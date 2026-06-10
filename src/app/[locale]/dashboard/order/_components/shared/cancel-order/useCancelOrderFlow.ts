'use client'

import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useQueryClient } from '@tanstack/react-query'
import { shouldRequireRefundMethod } from '@/app/[locale]/dashboard/order/_utils/payment-state'

import useCancelOrder, {
    CancelOrderRequest,
} from '@/queries/order/useCancelOrder'
import useCancelOrderOptions from '@/queries/order/useCancelOrderOptions'
import useVerifyCancelOrderOTP from '@/queries/order/useVerifyCancelOrderOTP'
import { cancelOrderSchema } from './schemas'

import { z } from 'zod'
import { BankDetailsData } from './BankAccountDetailsModal'
import { OTP_TTL_SECONDS } from '../../../_utils/cancel-order-constants'

// ============================================================================
// Types
// ============================================================================

export type CancelOrderFormValues = z.infer<typeof cancelOrderSchema>

// ============================================================================
// Hook
// ============================================================================

interface UseCancelOrderFlowProps {
    orderCode: string
    paymentType?: string
    paymentStatus?: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
    onBankDetailsSubmit?: (bankDetails: BankDetailsData) => void
    onCancelSuccess?: () => void
}

interface UseCancelOrderFlowReturn {
    // Options
    reasonsList: Array<{ id: string; value: string; order: number }>
    paymentMethodsList: Array<{
        id: string
        title: string
        needsBankAccountDetails: boolean
    }>
    optionsLoading: boolean

    // State
    isCOD: boolean
    hasRefundMethods: boolean
    isSubmitting: boolean
    isVerifyingOTP: boolean
    isResendingOTP: boolean

    // Modal states
    showBankDetailsModal: boolean
    showOTPModal: boolean
    otpTtl: number
    otpKey: number

    // Actions
    submitCancelOrder: (data: CancelOrderFormValues) => void
    submitBankDetails: (bankDetails: BankDetailsData) => void
    verifyOTP: (code: string) => void
    resendOTP: () => void
    openBankDetailsModal: () => void
    closeBankDetailsModal: () => void
    closeOTPModal: () => void
}

export const useCancelOrderFlow = ({
    orderCode,
    paymentType,
    paymentStatus,
    open,
    onOpenChange,
    onBankDetailsSubmit,
    onCancelSuccess,
}: UseCancelOrderFlowProps): UseCancelOrderFlowReturn => {
    const t = useTranslations()
    const queryClient = useQueryClient()

    // Modal states
    const [showBankDetailsModal, setShowBankDetailsModal] = useState(false)
    const [showOTPModal, setShowOTPModal] = useState(false)
    const [otpTtl, setOtpTtl] = useState(OTP_TTL_SECONDS)
    const [otpKey, setOtpKey] = useState(0) // Used to reset countdown timer
    const [pendingBankDetails, setPendingBankDetails] =
        useState<BankDetailsData | null>(null)
    const [pendingFormData, setPendingFormData] =
        useState<CancelOrderFormValues | null>(null)

    const isTransitioningRef = useRef(false)
    const lastCancelRequestRef = useRef<CancelOrderRequest | null>(null)

    // API calls
    const { options, loading: optionsLoading } = useCancelOrderOptions(
        orderCode,
        !!open
    )
    const cancelOrderMutation = useCancelOrder()
    const verifyOTPMutation = useVerifyCancelOrderOTP()

    // Derived values
    const reasonsList = useMemo(
        () => options?.reasons ?? [],
        [options?.reasons]
    )

    const paymentMethodsList = useMemo(
        () => options?.paymentMethods ?? [],
        [options?.paymentMethods]
    )

    // isCOD: true if payment type is CASH_ON_DELIVERY
    const isCOD = useMemo(
        () => paymentType === 'CASH_ON_DELIVERY',
        [paymentType]
    )

    // hasRefundMethods: true if paymentMethodsList has items
    const hasRefundMethods = useMemo(() => {
        if (!shouldRequireRefundMethod(paymentStatus)) return false
        return paymentMethodsList.length > 0
    }, [paymentMethodsList, paymentStatus])

    const isSubmitting = cancelOrderMutation.isPending
    const isVerifyingOTP = verifyOTPMutation.isPending

    useEffect(() => {
        if (!open && !isTransitioningRef.current) {
            setShowBankDetailsModal(false)
            setShowOTPModal(false)
        }
        if (!open) {
            isTransitioningRef.current = false
        }
    }, [open])

    // Helper function to handle mutation errors
    const handleMutationError = useCallback(
        (error: unknown) => {
            toast.error(t('order-cancel-error-server'))
        },
        [t]
    )

    // Helper function to check if response indicates success
    const isSuccessResponse = useCallback((response: unknown): boolean => {
        const res = response as Record<string, unknown>

        // Check response.success (lowercase)
        if (res.success === true) return true
        // Check response.Success (uppercase)
        if (res.Success === true) return true

        // Check response.result?.success
        if (res.result && typeof res.result === 'object') {
            const result = res.result as Record<string, unknown>
            if (result.success === true) return true
            if (result.Success === true) return true
        }

        return false
    }, [])

    // Helper function to extract error message from API response
    const getErrorMessage = useCallback(
        (response: unknown): string => {
            const res = response as Record<string, unknown>

            if (res.snackbar && typeof res.snackbar === 'object') {
                const snackbar = res.snackbar as Record<string, unknown>
                if (snackbar.message) {
                    if (typeof snackbar.message === 'object') {
                        const msgObj = snackbar.message as Record<
                            string,
                            unknown
                        >
                        const stringValue = Object.values(msgObj).find(
                            (v) => typeof v === 'string'
                        )
                        return (
                            (stringValue as string) ||
                            t('order-cancel-error-default')
                        )
                    }
                    return String(snackbar.message)
                }
            }

            // Second priority: error object with message
            if (res.error && typeof res.error === 'object') {
                const errorObj = res.error as Record<string, unknown>
                if (errorObj.message) {
                    return String(errorObj.message)
                }
            }

            // Default message
            return t('order-cancel-error-default')
        },
        [t]
    )

    // Helper: Get payment method ID based on form data and COD status
    const getPaymentMethodId = useCallback(
        (refundMethod?: string): string | undefined => {
            if (isCOD) {
                return paymentMethodsList[0]?.id || undefined
            }
            return refundMethod || paymentMethodsList[0]?.id || undefined
        },
        [isCOD, paymentMethodsList]
    )

    // Helper: Prepare cancel order request data
    const prepareCancelData = useCallback(
        (
            reasonId: string,
            additionalNotes: string,
            paymentMethodId?: string
        ): CancelOrderRequest => {
            const cancelData: CancelOrderRequest = {
                reasonId,
                additionalNotes: additionalNotes || '',
                orderCode,
                bankAccount: undefined,
            }

            if (paymentMethodId) {
                cancelData.paymentMethodId = paymentMethodId
            }

            return cancelData
        },
        [orderCode]
    )

    // Helper: Finalize successful cancellation and refresh related data
    const finalizeCancellationSuccess = useCallback(() => {
        setShowOTPModal(false)
        setShowBankDetailsModal(false)
        if (pendingBankDetails) {
            onBankDetailsSubmit?.(pendingBankDetails)
        }
        onOpenChange?.(false)
        onCancelSuccess?.()

        // Invalidate all order queries to refresh data
        const ORDER_QUERY_KEYS = ['Orders', 'orders-Status', 'orderDetails'] as const
        ORDER_QUERY_KEYS.forEach((key) => {
            queryClient.invalidateQueries({
                queryKey: [key],
            })
        })
    }, [
        pendingBankDetails,
        onBankDetailsSubmit,
        onOpenChange,
        onCancelSuccess,
        queryClient,
    ])

    // Helper: Handle successful cancel order response for OTP-based flow
    const handleCancelOrderSuccess = useCallback(() => {
        toast.success(t('order-cancel-otp-sent'))
        isTransitioningRef.current = true
        setShowOTPModal(true)
        onOpenChange?.(false)
    }, [t, onOpenChange])

    // Helper: Check if bank details are needed for the selected payment method
    const needsBankDetails = useCallback(
        (refundMethod?: string): boolean => {
            if (isCOD) return false
            const selectedMethod = paymentMethodsList.find(
                (pm) => pm.id === refundMethod
            )
            return selectedMethod?.needsBankAccountDetails ?? false
        },
        [isCOD, paymentMethodsList]
    )

    // Submit cancel order
    const submitCancelOrder = useCallback(
        (data: CancelOrderFormValues) => {
            const paymentMethodId = getPaymentMethodId(data.refundMethod)
            const needsBank = needsBankDetails(data.refundMethod)

            const cancelData = prepareCancelData(
                data.reason,
                data.additionalNotes || '',
                paymentMethodId
            )

            // Store the request for potential resend
            lastCancelRequestRef.current = cancelData

            if (isCOD) {
                cancelOrderMutation.mutate(cancelData, {
                    onSuccess: (response) => {
                        if (isSuccessResponse(response)) {
                            toast.success(t('order-cancel-success'))
                            finalizeCancellationSuccess()
                        } else {
                            toast.error(getErrorMessage(response))
                        }
                    },
                    onError: handleMutationError,
                })
                return
            }

            // For non-COD - check if bank details needed
            if (needsBank) {
                setPendingFormData(data)
                isTransitioningRef.current = true
                setShowBankDetailsModal(true)
                onOpenChange?.(false)
            } else {
                cancelOrderMutation.mutate(cancelData, {
                    onSuccess: (response) => {
                        if (isSuccessResponse(response)) {
                            handleCancelOrderSuccess()
                        } else {
                            toast.error(getErrorMessage(response))
                        }
                    },
                    onError: handleMutationError,
                })
            }
        },
        [
            isCOD,
            paymentMethodsList,
            orderCode,
            cancelOrderMutation,
            setPendingFormData,
            setShowOTPModal,
            onOpenChange,
            getErrorMessage,
            isSuccessResponse,
            t,
            getPaymentMethodId,
            prepareCancelData,
            needsBankDetails,
            handleCancelOrderSuccess,
        ]
    )

    // Submit bank details
    const submitBankDetails = useCallback(
        (bankDetails: BankDetailsData) => {
            const formData = pendingFormData || {
                reason: '',
                additionalNotes: '',
                refundMethod: '',
            }

            const paymentMethodId =
                formData.refundMethod || paymentMethodsList[0]?.id || undefined

            const cancelData: CancelOrderRequest = {
                reasonId: formData.reason || paymentMethodsList[0]?.id || '',
                additionalNotes: formData.additionalNotes || '',
                orderCode,
                bankAccount: {
                    accountName: bankDetails.accountName,
                    accountType: 'current',
                    accountNumber: bankDetails.accountNumber,
                    bankId: bankDetails.bankId,
                },
            }

            if (paymentMethodId) {
                cancelData.paymentMethodId = paymentMethodId
            }

            lastCancelRequestRef.current = cancelData

            cancelOrderMutation.mutate(cancelData, {
                onSuccess: (response) => {
                    if (isSuccessResponse(response)) {
                        toast.success(t('order-cancel-otp-sent'))
                        setPendingBankDetails(bankDetails)
                        setShowBankDetailsModal(false)
                        setShowOTPModal(true)
                    } else {
                        toast.error(getErrorMessage(response))
                    }
                },
                onError: handleMutationError,
            })
        },
        [
            pendingFormData,
            paymentMethodsList,
            orderCode,
            cancelOrderMutation,
            getErrorMessage,
            isSuccessResponse,
            t,
            handleMutationError,
        ]
    )

    // Verify OTP
    const verifyOTP = useCallback(
        (code: string) => {
            verifyOTPMutation.mutate(
                { orderCode, code },
                {
                    onSuccess: (response) => {
                        if (isSuccessResponse(response)) {
                            toast.success(t('order-cancel-success'))
                            finalizeCancellationSuccess()
                        } else {
                            toast.error(getErrorMessage(response))
                        }
                    },
                    onError: handleMutationError,
                }
            )
        },
        [
            orderCode,
            pendingBankDetails,
            onBankDetailsSubmit,
            onOpenChange,
            onCancelSuccess,
            verifyOTPMutation,
            getErrorMessage,
            isSuccessResponse,
            t,
            handleMutationError,
            finalizeCancellationSuccess,
        ]
    )

    const resendOTP = useCallback(() => {
        if (!lastCancelRequestRef.current) {
            toast.error(t('order-cancel-otp-resend-error'))
            return
        }

        cancelOrderMutation.mutate(lastCancelRequestRef.current, {
            onSuccess: (response) => {
                if (isSuccessResponse(response)) {
                    toast.success(t('order-cancel-otp-resent'))
                    setOtpTtl(OTP_TTL_SECONDS)
                    setOtpKey((prev) => prev + 1) // Reset countdown timer
                } else {
                    toast.error(getErrorMessage(response))
                }
            },
            onError: handleMutationError,
        })
    }, [
        cancelOrderMutation,
        getErrorMessage,
        isSuccessResponse,
        t,
        handleMutationError,
    ])

    // Modal controls
    const openBankDetailsModal = useCallback(() => {
        setShowBankDetailsModal(true)
    }, [])

    const closeBankDetailsModal = useCallback(() => {
        setShowBankDetailsModal(false)
        setPendingFormData(null)
    }, [])

    const closeOTPModal = useCallback(() => {
        setShowOTPModal(false)
    }, [])

    return {
        // Options
        reasonsList,
        paymentMethodsList,
        optionsLoading,

        // State
        isCOD,
        hasRefundMethods,
        isSubmitting,
        isVerifyingOTP,
        isResendingOTP: cancelOrderMutation.isPending,

        // Modal states
        showBankDetailsModal,
        showOTPModal,
        otpTtl,
        otpKey,

        // Actions
        submitCancelOrder,
        submitBankDetails,
        verifyOTP,
        resendOTP,
        openBankDetailsModal,
        closeBankDetailsModal,
        closeOTPModal,
    }
}
