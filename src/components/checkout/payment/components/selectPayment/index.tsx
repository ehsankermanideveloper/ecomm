'use client'
import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import useDir from '@/hooks/useDir'
import useLoading from '@/hooks/useLoading'
import { cn } from '@/lib/utils'
import { useCheckStripe } from '@/queries/cart/checkAvalableStripe'
import { useCartActions } from '@/queries/cart/useCart'
import { useEffect, useState, type FC } from 'react'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import ShowRestrictionMessage from '@/components/checkout/cart/components/ShowRestrictionMessage'

interface SelectPaymentProps {}

const SelectPayment: FC<SelectPaymentProps> = ({}) => {
    const dir = useDir()
    const { step } = useParams()

    const { cart, secretKeyByCartId } = useCartActions()
    const [clientSecret, setClientSecret] = useState<string | null>(null)
    const availablePaymentMethods = cart?.availablePaymentMethods
    const selectedPaymentMethodId = cart?.paymentMethodId
    const { setLoading } = useLoading()
    const { partialAddInfo } = useCartActions()
    const { data: stripe, isLoading } = useCheckStripe()

    const selectedStripeById = (id: string): boolean => {
        if (
            selectedPaymentMethodId === id &&
            selectedPaymentMethodId ===
                availablePaymentMethods?.filter(
                    (item) => item?.handlerName === 'STRIPE'
                )?.[0]?.id
        )
            return true
        return false
    }
    const selectedStripe = (): boolean => {
        if (
            selectedPaymentMethodId ===
            availablePaymentMethods?.filter(
                (item) => item.handlerName === 'STRIPE'
            )?.[0]?.id
        )
            return true
        return false
    }

    useEffect(() => {
        if (selectedStripe() && step === 'payment') secretKeyByCartId.mutate()
    }, [selectedPaymentMethodId])

    useEffect(() => {
        if (secretKeyByCartId.data?.result?.client_secret)
            setClientSecret(secretKeyByCartId.data?.result.client_secret)
    }, [secretKeyByCartId])

    const PaymentMethodSkeleton = () => {
        return (
            <div className="animate-pulse rounded-lg bg-white p-4 shadow-sm">
                {/* Title skeleton */}
                <div className="mb-4 h-6 w-3/4 rounded bg-gray-200"></div>

                {/* Description skeleton */}
                <div className="space-y-2">
                    <div className="h-4 w-full rounded bg-gray-200"></div>
                    <div className="h-4 w-5/6 rounded bg-gray-200"></div>
                </div>

                {/* Payment method icons skeleton */}
                <div className="mt-6 flex space-x-4">
                    <div className="h-10 w-16 rounded bg-gray-200"></div>
                    <div className="h-10 w-16 rounded bg-gray-200"></div>
                </div>
            </div>
        )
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
                // if(selectedStripeById(payment.id))
                return (
                    <label
                        className={cn(
                            'flex gap-4',
                            stripe?.result?.available !== true &&
                                payment?.handlerName === 'STRIPE' &&
                                'opacity-40',
                            !payment?.active && 'opacity-40'
                        )}
                        key={payment?.id}
                        htmlFor={payment?.id}
                    >
                        <RadioGroupItem
                            disabled={
                                !payment?.active ||
                                (stripe?.result?.available !== true &&
                                    payment?.handlerName === 'STRIPE')
                            }
                            value={payment?.id}
                            id={payment?.id}
                            className="mt-4"
                        />

                        <div className="flex w-full flex-col justify-start gap-3 rounded-2xl border border-grayscale-200 p-4">
                            <div className="flex flex-row justify-start gap-3">
                                {payment?.iconLink && (
                                    <Image
                                        className="h-6 w-6"
                                        src={payment?.iconLink}
                                        width={20}
                                        height={20}
                                        alt={payment?.name}
                                    />
                                )}
                                <div className="flex cursor-pointer flex-col justify-start gap-1 text-grayscale-950">
                                    <p className="flex flex-row items-center justify-start gap-4 text-sm font-semibold">
                                        {payment?.name}
                                    </p>
                                    <span className="text-xs font-medium text-grayscale-700">
                                        {payment?.description}
                                    </span>
                                    {!payment?.active && (
                                        <ShowRestrictionMessage
                                            message={payment?.activationMessage}
                                        />
                                    )}
                                </div>
                            </div>

                            {selectedStripeById(payment?.id) &&
                                clientSecret && (
                                    <Stripe
                                        showButton={false}
                                        clientSecret={clientSecret}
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
