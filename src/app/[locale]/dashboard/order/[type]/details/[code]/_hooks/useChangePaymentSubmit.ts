// ============================================================================
// useChangePaymentSubmit – submit تغییر روش پرداخت و ریدایرکت/باز کردن مودال
// ============================================================================

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { toast } from 'react-toastify'
import useModifyPaymentMethod from '@/queries/order/useModifyPaymentMethod'

/** Handler names from API (e.g. STRIPE, ON_DELIVERY, BANK_TRANSFER). */
const PAYMENT_METHOD = {
    BANK_TRANSFER: 'BANK_TRANSFER',
    CASH_ON_DELIVERY: 'CASH_ON_DELIVERY',
    ON_DELIVERY: 'ON_DELIVERY',
    STRIPE: 'STRIPE',
} as const

export type UseChangePaymentSubmitOptions = {
    orderCode: string
    locale: string
    refetch: () => void
    onCloseModal: () => void
    /** Called after confirming Stripe so parent can open Stripe payment modal. */
    onStripeModalOpen?: () => void
}

export type UseChangePaymentSubmitResult = {
    handleSubmit: (newPaymentHandlerName: string) => Promise<void>
    isRedirecting: boolean
}

/**
 * Handles change-payment-method submit: calls API, then either redirects
 * (BANK_TRANSFER / COD) or opens Stripe modal or shows toast.
 * Does not refetch when redirecting or opening Stripe modal to avoid route/data mismatch.
 */
export function useChangePaymentSubmit({
    orderCode,
    locale,
    refetch,
    onCloseModal,
    onStripeModalOpen,
}: UseChangePaymentSubmitOptions): UseChangePaymentSubmitResult {
    const router = useRouter()
    const t = useTranslations()
    const [isRedirecting, setIsRedirecting] = useState(false)
    const { mutateAsync: modifyPaymentMethod } = useModifyPaymentMethod()

    const handleSubmit = useCallback(
        async (newPaymentHandlerName: string) => {
            if (!orderCode) return

            const methodUpper = newPaymentHandlerName.toUpperCase()
            const isBankTransfer = methodUpper === PAYMENT_METHOD.BANK_TRANSFER
            const isCashOnDelivery =
                methodUpper === PAYMENT_METHOD.CASH_ON_DELIVERY ||
                methodUpper === PAYMENT_METHOD.ON_DELIVERY
            const isStripe = methodUpper === PAYMENT_METHOD.STRIPE

            try {
                await modifyPaymentMethod({
                    orderCode,
                    paymentMethodType: newPaymentHandlerName,
                })
                onCloseModal()

                if (isBankTransfer || isCashOnDelivery) {
                    setIsRedirecting(true)
                    router.push(
                        `/${locale}/checkout/paymentMethodConfirmed/${orderCode}?method=${encodeURIComponent(newPaymentHandlerName)}`
                    )
                    return
                }
                if (isStripe) {
                    onStripeModalOpen?.()
                    return
                }
                refetch()
                toast.success(t('order-change-payment-success'))
            } catch (err) {
                toast.error(t('order-change-payment-error'))
                throw err
            }
        },
        [
            orderCode,
            locale,
            onCloseModal,
            onStripeModalOpen,
            refetch,
            modifyPaymentMethod,
            router,
            t,
        ]
    )

    return { handleSubmit, isRedirecting }
}
