'use client'
import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'
import { useCheckStripe } from '@/queries/cart/checkAvalableStripe'
import { useCartActions } from '@/queries/cart/useCart'
import { type FC } from 'react'

interface SelectPaymentProps {}

const SelectPayment: FC<SelectPaymentProps> = ({}) => {
    const dir = useDir()
    const { cart } = useCartActions()
    const availablePaymentMethods = cart?.availablePaymentMethods
    const selectedPaymentMethodId = cart?.paymentMethodId
    const { setLoading } = useLoading()
    const { partialAddInfo } = useCartActions()
    const { data: status } = useCheckStripe()

    const selectedStripe = (id: string): boolean => {
        if (
            selectedPaymentMethodId == id &&
            selectedPaymentMethodId ===
                availablePaymentMethods?.filter(
                    (item) => item.id === '1a4e3502-4c7e-4fdc-ab45-51f8a57e544d'
                )?.[0].id
        )
            return true
        return false
    }

    return (
        <RadioGroup
            value={selectedPaymentMethodId ?? undefined}
            className="flex flex-col justify-start gap-3"
            onValueChange={async (e) => {
                setLoading(true)
                await partialAddInfo({ paymentMethodId: e }).then((res) => {
                    if (res.success) setLoading(false)
                })
            }}
            dir={dir}
        >
            {availablePaymentMethods?.map((payment) => {
                return (
                    <label
                        className={cn(
                            'flex gap-4',
                            status === false &&
                                payment.id ===
                                    '1a4e3502-4c7e-4fdc-ab45-51f8a57e544d' &&
                                'opacity-40'
                        )}
                        key={payment?.id}
                        htmlFor={payment?.id}
                    >
                        <RadioGroupItem
                            disabled={
                                !payment?.active ||
                                (status === false &&
                                    payment.id ===
                                        '1a4e3502-4c7e-4fdc-ab45-51f8a57e544d')
                            }
                            value={payment?.id}
                            id={payment?.id}
                            className="mt-4"
                        />

                        <div className="flex  flex-col w-full justify-start gap-3 rounded-2xl border border-grayscale-200 p-4">
                            <div className="flex flex-col cursor-pointer justify-start gap-1 text-grayscale-950">
                                <p className="flex flex-row justify-start gap-2 text-sm font-semibold">
                                    {payment?.name}
                                </p>
                                <span className="text-xs font-medium text-grayscale-700">
                                    {payment?.description}
                                </span>
                            </div>
                            {selectedStripe(payment?.id) && (
                                <Stripe
                                    showOrderSummery={false}
                                    clientSecret="pi_3RFqyPQh5iUjmtyV0i0mLxpF_secret_cpOgSpn5nHcOSlvBQdKRgjn2f"
                                />
                            )}
                        </div>
                    </label>
                )
            })}
        </RadioGroup>
    )
}
export default SelectPayment
