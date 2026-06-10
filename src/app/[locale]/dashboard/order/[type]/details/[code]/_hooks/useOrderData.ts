// ============================================================================
// Order Details Hooks - All order-related hooks
// ============================================================================

import { useCallback, useMemo } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { formatDateStandard } from '@/lib/utils'
import useOrderDetails from '@/queries/order/useOrderDetails'
import useBankTransfer from '@/queries/order/useBankTransfer'
import { PaymentStatusEnum, ResultOrder } from '@/queries/order/type'
import {
    isCancelActionDisabled,
    shouldShowCancelAction,
} from '@/app/[locale]/dashboard/order/_utils/payment-state'
import type { OrderStepperType } from '@/app/[locale]/dashboard/order/_components/shared'
import {
    BankDetails,
    StatusBadge,
    PaymentHistoryEntry,
    MenuItem,
    InvoiceData,
} from '../types'
import { ACTION_ICONS } from './useModals'

// ============================================================================
// Data Fetching Hooks
// ============================================================================

/**
 * Hook for fetching order details and bank transfer data
 */
export const useOrderData = (orderCode: string) => {
    const { loading, result: orderData, refetch } = useOrderDetails(orderCode)
    const { data: bankTransferData } = useBankTransfer(orderCode)

    const bankDetails = useMemo((): BankDetails | null => {
        if (
            !bankTransferData?.result ||
            !Array.isArray(bankTransferData.result)
        ) {
            return null
        }

        const transfer = bankTransferData.result[0]

        if (!transfer) {
            return null
        }

        return {
            accountName: transfer.bankName || '',
            bankName: transfer.bankName || '',
            accountNumber: transfer.transactionCode || '',
            iban: '',
            swiftCode: '',
        }
    }, [bankTransferData])

    return {
        loading,
        orderData: orderData || null,
        bankDetails,
        refetch,
    }
}

// ============================================================================
// Order Status Hooks
// ============================================================================

/**
 * Hook for extracting order status and derived boolean values
 */
export const useOrderStatus = (orderData: ResultOrder | null) => {
    return useMemo(() => {
        if (!orderData) {
            return {
                stepperData: null,
                isBankTransfer: false,
                isCashOnDelivery: false,
                isUnpaid: false,
            }
        }

        const stepperData: OrderStepperType | null = orderData.stepper
            ? {
                  currentStep: orderData.stepper.currentStep,
                  steps: orderData.stepper.steps.map((step) => ({
                      label: step.label,
                      descriptions: '',
                      isComplete: step.isComplete,
                  })),
              }
            : null

        const isBankTransfer = orderData.paymentType === 'BANK_TRANSFER'
        const isCashOnDelivery = orderData.paymentType === 'CASH_ON_DELIVERY'
        const isUnpaid = orderData.paymentStatus !== PaymentStatusEnum.PAID

        return {
            stepperData,
            isBankTransfer,
            isCashOnDelivery,
            isUnpaid,
        }
    }, [orderData])
}

// ============================================================================
// Helper Hooks
// ============================================================================

/**
 * Hook for formatting dates using Persian calendar
 */
export const useFormatDate = () => {
    const locale = useLocale()

    const formatDate = useCallback(
        (dateString?: string | null) => {
            if (!dateString) return ''
            return formatDateStandard(dateString, locale)
        },
        [locale]
    )

    return { formatDate }
}

/**
 * Hook for building status badges from order data
 */
export const useStatusBadges = (orderData: ResultOrder | null | undefined) => {
    return useMemo((): StatusBadge[] => {
        if (!orderData?.statuses) return []

        const badges: StatusBadge[] = []

        // First: Payment status
        if (orderData.statuses.paymentStatusObject) {
            badges.push({
                text: orderData.statuses.paymentStatusObject.name || '',
                variant: orderData.statuses.paymentStatusObject.variant,
            })
        }

        // Second: Order status
        if (orderData.statuses.orderStatusObject) {
            badges.push({
                text: orderData.statuses.orderStatusObject.name || '',
                variant: orderData.statuses.orderStatusObject.variant,
            })
        }

        return badges
    }, [orderData])
}

/**
 * Hook for building payment history from order data
 */
export const usePaymentHistory = (
    orderData: ResultOrder | null | undefined,
    formatDate: (dateString?: string | null) => string
) => {
    return useMemo((): PaymentHistoryEntry[] => {
        if (!orderData) return []

        const paymentMethod = orderData.paymentMethod
        const confirmedAmount = orderData.paymentDue?.remaining?.confirmed

        return [
            {
                date: formatDate(orderData.createdAt),
                method: paymentMethod?.name || orderData.paymentType || '',
                amount: confirmedAmount || {
                    fixed: {
                        value: 0,
                        currency: { id: '', name: '', symbol: '' },
                    },
                },
            },
        ]
    }, [orderData, formatDate])
}

/**
 * Hook for order actions menu items
 */
export const useOrderMenuItems = (
    handleMenuAction: (action: string) => void,
    includeSupport: boolean = false,
    orderData?: ResultOrder | null
): MenuItem[] => {
    const t = useTranslations()

    return useMemo(() => {
        const items: MenuItem[] = []

        if (includeSupport) {
            items.push({
                text: t('contact-support'),
                onClick: () => handleMenuAction('support'),
                icon: ACTION_ICONS.support,
            })
        }

        items.push(
            // {
            //     text: t('order-write-feedback'),
            //     onClick: () => handleMenuAction('feedback'),
            //     icon: ACTION_ICONS.feedback,
            // },
            {
                text: t('order-view-invoice'),
                onClick: () => handleMenuAction('invoice'),
                icon: ACTION_ICONS.invoice,
            }
        )

        // Only show cancel button if order is not cancelled, rejected, or delivered
        const canCancel = shouldShowCancelAction(orderData)
        const isCancelDisabled = isCancelActionDisabled(orderData)

        if (canCancel) {
            items.push({
                text: t('order-cancel-order'),
                onClick: () => {
                    if (isCancelDisabled) return
                    handleMenuAction('cancel')
                },
                icon: ACTION_ICONS.cancel,
                disabled: isCancelDisabled,
                className: isCancelDisabled
                    ? 'cursor-not-allowed text-grayscale-400 hover:bg-transparent'
                    : undefined,
            })
        }

        return items
    }, [handleMenuAction, t, includeSupport, orderData])
}

// ============================================================================
// Invoice Hooks
// ============================================================================

type DateFormatter = (dateString?: string | null) => string

/**
 * Build invoice payload for {@link InvoiceModal} from order API data.
 * - Non-COD: issue date and due date both use {@link ResultOrder.createdAt}.
 * - COD: issue date uses createdAt; due date uses {@link ResultOrder.deliveredAt} when available.
 * - Reference number is left empty until the API provides it.
 */
export function buildInvoiceFromOrder(
    orderData: ResultOrder,
    formatDate: DateFormatter
): InvoiceData {
    const isCOD = orderData.paymentType === 'CASH_ON_DELIVERY'

    const status =
        orderData.statuses?.paymentStatusObject

    const issueDateFormatted = formatDate(orderData.createdAt)
    const dueDateFormatted = isCOD
        ? orderData.deliveredAt
            ? formatDate(orderData.deliveredAt)
            : ''
        : issueDateFormatted

    const destination = orderData.destination
    const customerAddress = destination
        ? `${destination.postalAddress}, ${destination.city.name}, ${destination.state.name}`
        : ''

    const userFullName =
        `${orderData.user?.firstName || ''} ${orderData.user?.lastName || ''}`.trim()
    const customerName = (destination?.name || userFullName).trim()

    const customerPhone = destination?.phone || orderData.user?.phone || ''

    const items = (orderData.items || []).map((item) => ({
        description:
            item.productInstance?.title || item.product?.modelName || '',
        subText:
            item.productInstance?.fieldsValue
                ?.map((f) => `${f.field?.name}: ${f.value}`)
                .join(', ') || '',
        quantity: item.qty || 1,
        unitPrice: item.productInstance?.price || 0,
        amount: (item.productInstance?.price || 0) * (item.qty || 1),
    }))

    const total = orderData.cart?.invoice?.total?.fixed?.value
        ? Number(orderData.cart.invoice.total.fixed.value)
        : 0

    let totalDue = total
    if (orderData.paymentDue?.remaining?.paymentDue?.fixed?.value) {
        totalDue = Number(
            orderData.paymentDue.remaining.paymentDue.fixed.value
        )
    }

    const currencySymbol =
        orderData.cart?.invoice?.currency?.symbol?.trim() || ''

    return {
        invoiceNumber: orderData.orderCode || '',
        status,
        issueDate: issueDateFormatted,
        dueDate: dueDateFormatted,
        customerName,
        customerAddress,
        customerPhone,
        items,
        total,
        totalDue,
        referenceNumber: '',
        currencySymbol,
    }
}

/**
 * Hook for building invoice data from order data
 */
export const useInvoice = (
    orderData: ResultOrder | null | undefined,
    formatDate: DateFormatter
) => {
    return useMemo((): InvoiceData | undefined => {
        if (!orderData) return undefined
        return buildInvoiceFromOrder(orderData, formatDate)
    }, [orderData, formatDate])
}
