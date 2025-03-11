'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from '@/navigation'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import ContainerPrimary from '@/components/containers/primary'
import StepVertical from '@/components/step/StepVertical'
import OrderSummary from './OrderSummary'
import AddNewAddressBtn from '../address/components/AddNewAddressBtn'
import { useSearchParams } from 'next/navigation'

const CartPage = dynamic(() => import('./cartPage'))
const SelectPayment = dynamic(
    () => import('../payment/components/selectPayment')
)
const DeliveryShipping = dynamic(
    () => import('../address/components/delivery-shipping')
)
const ChooseAnAddress = dynamic(
    () => import('../address/components/ChooseAnAddress')
)

export default function Cart() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const t = useTranslations()
    const { cart, partialAddInfo } = useCartActions()

    const [step, setStep] = useState<
        'cart' | 'address' | 'delivery' | 'payment'
    >('cart')
    const [passStep, setPassStep] = useState(new Set<string>())

    const steps = {
        cart: 'address',
        address: 'delivery',
        delivery: 'payment',
        payment: null,
    }

    useEffect(() => {
        setPassStep((prev) => new Set(prev).add(step as string))
    }, [step])

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 py-16">
            <div className="flex gap-20">
                <div className="flex flex-1 flex-col bg-white">
                    {[
                        {
                            title: 'Cart',
                            subtitle: 'Review your items',
                            component: <CartPage className="w-full" />,
                            count: cart?.cartItems?.length,
                            stepKey: 'cart',
                        },
                        {
                            title: 'Shipping Address',
                            subtitle: 'Select the address',
                            component: (
                                <div className="relative mb-5 flex max-h-96 w-full flex-col gap-5 overflow-y-auto pe-5">
                                    <div className="absolute -top-9 end-0 z-10 -translate-y-1/2">
                                        <AddNewAddressBtn addToCart />
                                    </div>
                                    <ChooseAnAddress />
                                </div>
                            ),
                            count: cart?.cartItems?.length,
                            stepKey: 'address',
                        },
                        {
                            title: 'Delivery Method',
                            subtitle: 'Select the delivery method',
                            component: <DeliveryShipping />,
                            stepKey: 'delivery',
                        },
                        {
                            title: 'Payment',
                            subtitle: 'Select the payment type',
                            component: (
                                <SelectPayment
                                    availablePaymentMethods={
                                        cart?.availablePaymentMethods
                                    }
                                    selectedPaymentMethodId={
                                        cart?.paymentMethodId as any
                                    }
                                    onSelect={(paymentMethodId) =>
                                        partialAddInfo({ paymentMethodId })
                                    }
                                />
                            ),
                            stepKey: 'payment',
                        },
                    ].map(({ title, subtitle, component, count, stepKey }) => (
                        <StepVertical
                            key={stepKey}
                            title={
                                <>
                                    {title}
                                    {step === stepKey &&
                                        count !== undefined && (
                                            <span className="font-normal">
                                                {' '}
                                                ({count} items)
                                            </span>
                                        )}
                                </>
                            }
                            subtitle={subtitle}
                            active={searchParams.get('step') === stepKey}
                            onChangeActive={() => {
                                setStep(stepKey as any)
                                router.push({
                                    pathname: '/cart',
                                    query: { step: stepKey },
                                })
                            }}
                            component={component}
                            disable={passStep.has(stepKey)}
                        />
                    ))}
                </div>
                <OrderSummary
                    url={steps[step] as string}
                    className="relative w-full lg:sticky lg:top-10 lg:mx-auto"
                />
            </div>
        </ContainerPrimary>
    )
}
