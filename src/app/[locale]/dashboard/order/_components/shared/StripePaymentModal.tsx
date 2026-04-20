'use client'

import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { useStripePaymentLink } from '@/queries/order/useStripePaymentLink'
import { CardCoin } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useEffect, useRef } from 'react'

export type StripePaymentModalProps = {
    open: boolean
    onOpenChange: (open: boolean) => void
    orderCode: string
    refetch?: () => void
    /** Called after successful payment (e.g. to redirect to paymentMethodConfirmed). */
    onPaymentSuccess?: () => void
}

/**
 * Modal for Stripe payment after user confirms changing payment method to Stripe.
 * Uses ResponsiveModal; creates payment link when open and shows Stripe form when client_secret is ready.
 */
export default function StripePaymentModal({
    open,
    onOpenChange,
    orderCode,
    refetch = () => {},
    onPaymentSuccess,
}: StripePaymentModalProps) {
    const t = useTranslations()
    const triggeredRef = useRef(false)

    const { mutate: createPaymentLink, data, isPending } = useStripePaymentLink()

    useEffect(() => {
        if (!open) {
            triggeredRef.current = false
            return
        }
        if (!orderCode || triggeredRef.current) return
        triggeredRef.current = true
        createPaymentLink({ orderCode })
    }, [open, orderCode, createPaymentLink])

    useEffect(() => {
        if (data?.success === true) refetch()
    }, [data?.success, refetch])

    const hasClientSecret =
        data?.success === true && !!data?.result?.client_secret

    return (
        <ResponsiveModal
            open={open}
            onOpenChange={onOpenChange}
            onClose={() => onOpenChange(false)}
            modalName={
                <div
                    className="flex flex-col justify-start text-lg font-medium"
                    onClick={(e) => e.preventDefault()}
                >
                    <div className="w-fit rounded-full bg-success-50 p-2">
                        <CardCoin
                            size="2.5rem"
                            className="rounded-full bg-success-100 p-2 text-success-500"
                        />
                    </div>
                    <span className="mt-4 text-grayscale-950">
                        {t('Pay-using-Debit/Credit-Card')}
                    </span>
                    <span className="mt-1 text-sm font-medium text-grayscale-700">
                        {t('retry-payment-for-your-oder-with-Debit/Credit-Card')}
                    </span>
                </div>
            }
            desktopWidth="max-w-[600px]"
            desktopHeight="max-h-[85vh]"
            contentClassName="flex flex-col"
        >
            {({ handleClose }) => (
                <div className="flex flex-col gap-4">
                    {isPending && !hasClientSecret && (
                        <p className="text-grayscale-600">{t('loading')}...</p>
                    )}
                    {hasClientSecret && (
                        <div className="z-20 -mt-2">
                            <Stripe
                                orderCode={orderCode}
                                showButton={true}
                                clientSecret={data?.result?.client_secret}
                                onPaymentSuccess={() => {
                                    handleClose()
                                    onPaymentSuccess?.()
                                }}
                            />
                        </div>
                    )}
                </div>
            )}
        </ResponsiveModal>
    )
}
