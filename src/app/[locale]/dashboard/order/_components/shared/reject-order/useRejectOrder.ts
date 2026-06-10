'use client'

import { useTranslations } from 'next-intl'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useQueryClient } from '@tanstack/react-query'

import useAvailableRefundPaymentMethods from '@/queries/order/useAvailableRefundPaymentMethods'
import {
    useChooseRefundPaymentMethodAfterRejection,
    useSubmitRefundBankDetails,
} from '@/queries/order/useRejectOrder'
import useVerifyRejectOrderOTP from '@/queries/order/useVerifyCancelOrderOTP'

import { OTP_TTL_SECONDS } from '../../../_utils/cancel-order-constants'
import { BankDetailsData } from '../cancel-order/BankAccountDetailsModal'

interface UseRejectOrderProps {
    orderCode: string
    open?: boolean
    onOpenChange?: (open: boolean) => void
    onBankDetailsSubmit?: (bankDetails: BankDetailsData) => void
    onRejectSuccess?: () => void
    onConfirm?: (item: any) => void
}

export const useRejectOrderFlow = ({
    orderCode,
    open,
    onOpenChange,
    onBankDetailsSubmit,
    onRejectSuccess,
    onConfirm,
}: UseRejectOrderProps) => {
    const t = useTranslations()
    const queryClient = useQueryClient()

    // ================== State ==================
    const [showBankDetailsModal, setShowBankDetailsModal] = useState(false)
    const [showOTPModal, setShowOTPModal] = useState(false)

    const [otpTtl, setOtpTtl] = useState(OTP_TTL_SECONDS)
    const [otpKey, setOtpKey] = useState(0)

    const [pendingSelectedItem, setPendingSelectedItem] = useState<any>(null)
    const [pendingBankDetails, setPendingBankDetails] =
        useState<BankDetailsData | null>(null)

    const isTransitioningRef = useRef(false)

    // ================== API ==================
    const { data, isPending: loading } =
        useAvailableRefundPaymentMethods(orderCode, !!open)

    const rejectMutation = useChooseRefundPaymentMethodAfterRejection()
    const verifyOTPMutation = useVerifyRejectOrderOTP()
    const submitBankMutation = useSubmitRefundBankDetails()

    // ================== Derived ==================
    const paymentMethodsList = useMemo(
        () => data?.result?.items ?? [],
        [data]
    )

    // ================== Effects ==================
    useEffect(() => {
        if (!open && !isTransitioningRef.current) {
            setShowBankDetailsModal(false)
            setShowOTPModal(false)
        }
        if (!open) isTransitioningRef.current = false
    }, [open])

    // ================== Helpers ==================
    const isSuccessResponse = (res: any) =>
        res?.success || res?.Success || res?.result?.success

    const handleError = useCallback(() => {
        toast.error(t('message-wrong'))
    }, [t])
    const resetPendingFlow = useCallback(() => {
        setPendingBankDetails(null)
        setPendingSelectedItem(null)
    }, [])

    const runSuccessSideEffects = useCallback(async () => {
        await queryClient.refetchQueries({
            queryKey: ['orderDetails', { code: orderCode }],
        })

        await queryClient.invalidateQueries({
            queryKey: [
                'available-refund-payment-methods-after-rejection',
                orderCode,
            ],
        })

        await queryClient.invalidateQueries({
            queryKey: ['bank-transfer', { orderCode }],
        })

        onRejectSuccess?.()
    }, [orderCode, queryClient, onRejectSuccess])

    // ================== Actions ==================

    const submitRejectOrder = useCallback(
        (methodId: string, selectedItem?: any) => {
            setPendingSelectedItem(selectedItem ?? null)
            rejectMutation.mutate(
                { orderCode, paymentMethodId: methodId },
                {
                    onSuccess: (res) => {
                        if (isSuccessResponse(res)) {
                            toast.success(
                                t('order-refund-choose-success')
                            )

                            isTransitioningRef.current = true
                            onOpenChange?.(false)
                            setShowOTPModal(false)
                            setShowBankDetailsModal(true)
                        } else {
                            toast.error(t('message-wrong'))
                            resetPendingFlow()
                        }
                    },
                    onError: () => {
                        handleError()
                        resetPendingFlow()
                    },
                }
            )
        },
        [orderCode, onOpenChange, t, rejectMutation, handleError, resetPendingFlow]
    )

    const submitBankDetails = useCallback(
        (bank: BankDetailsData) => {
            submitBankMutation.mutate(
                { orderCode, ...bank },
                {
                    onSuccess: (res) => {
                        if (isSuccessResponse(res)) {
                            setPendingBankDetails(bank)
                            setShowBankDetailsModal(false)
                            setShowOTPModal(true)
                        } else toast.error(t('message-wrong'))
                    },
                    onError: handleError,
                }
            )
        },
        [orderCode, submitBankMutation, handleError, t]
    )

    const verifyOTP = useCallback(
        (code: string) => {
            verifyOTPMutation.mutate(
                { orderCode, code },
                {
                    onSuccess: async (res) => {
                        if (isSuccessResponse(res)) {
                            toast.success(res.snackbar?.message)
                            setShowOTPModal(false)

                            if (pendingBankDetails) {
                                onBankDetailsSubmit?.(pendingBankDetails)
                            }

                            await runSuccessSideEffects()
                            onConfirm?.(pendingSelectedItem)
                            resetPendingFlow()
                        } else toast.error(t('message-wrong'))
                    },
                    onError: () => {
                        handleError()
                    },
                }
            )
        },
        [
            orderCode,
            pendingBankDetails,
            onBankDetailsSubmit,
            onConfirm,
            pendingSelectedItem,
            verifyOTPMutation,
            handleError,
            t,
            runSuccessSideEffects,
            resetPendingFlow,
        ]
    )

    const resendOTP = () => {
        setOtpTtl(OTP_TTL_SECONDS)
        setOtpKey((p) => p + 1)
    }

    return {
        paymentMethodsList,
        optionsLoading: loading,

        showBankDetailsModal,
        showOTPModal,

        otpTtl,
        otpKey,

        submitRejectOrder,
        submitBankDetails,
        verifyOTP,
        resendOTP,

        closeBankDetailsModal: () => {
            setShowBankDetailsModal(false)
            resetPendingFlow()
        },
        closeOTPModal: () => {
            setShowOTPModal(false)
            resetPendingFlow()
        },

        isSubmitting: rejectMutation.isPending,
        isVerifyingOTP: verifyOTPMutation.isPending,
    }
}