'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import dynamic from 'next/dynamic'
import { useRouter } from '@/navigation'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import ContainerPrimary from '@/components/containers/primary'
import StepVertical from '@/components/step/StepVertical'
import OrderSummary from './OrderSummary'
import AddNewAddressBtn from '../address/components/AddNewAddressBtn'
import { useSearchParams } from 'next/navigation'
import { useAddresses } from '@/queries/addresses/addresses'
import Image from '@/components/image'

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

type StepKey = 'cart' | 'address' | 'delivery' | 'payment'

export default function Cart() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const t = useTranslations()
    const { cart, partialAddInfo, getData } = useCartActions()

    const { addresses } = useAddresses()

    const currentStep = (searchParams.get('step') as StepKey) || 'cart'
    const addressId = searchParams.get('addressId')
    const shipmentMethodId = searchParams.get('shipmentMethodId')
    const paymentMethodId = searchParams.get('paymentMethodId')
    const scheduleDateId = searchParams.get('scheduleDateId')

    const [passStep, setPassStep] = useState(new Set<StepKey>())

    const steps: Record<StepKey, StepKey | null> = {
        cart: 'address',
        address: 'delivery',
        delivery: 'payment',
        payment: null,
    }

    const handleSubmit = async () => {
        const placeOrderData = await placeOrderAPI()
        // getData()

        const orderRoutes = {
            [TypeOfPlaceOrder.STRIPE]: `/checkout/gateway/${placeOrderData?.data?.clientSecret}/${placeOrderData?.data?.orderId}`,
            [TypeOfPlaceOrder.ON_DELIVERY]: `/checkout/paymentStatus/${placeOrderData.orderCode}`,
            [TypeOfPlaceOrder.BANK_TRANSFER]: `/checkout/paymentPending/${placeOrderData.orderCode}`,
        }

        if (placeOrderData?.type) {
            router.push(orderRoutes[placeOrderData?.type] as any)
        }
    }

    const queries = {
        ...(addressId && { addressId }),
        ...(shipmentMethodId && { shipmentMethodId }),
        ...(paymentMethodId && { paymentMethodId }),
    }

    const checkoutHandle = useCallback(() => {
        if (paymentMethodId) return handleSubmit()

        const nextStep = steps[currentStep ?? 'cart']
        if (nextStep) {
            router.push({
                pathname: '/cart',
                query: {
                    step: nextStep,
                    ...queries,
                },
            })
            setPassStep((prev) => new Set(prev).add(currentStep ?? 'cart'))
        }
    }, [
        router,
        steps,
        currentStep,
        addressId,
        shipmentMethodId,
        paymentMethodId,
    ])

    useEffect(() => {
        if (currentStep === 'address') setPassStep(new Set(['cart']))
        if (currentStep === 'delivery')
            setPassStep(new Set(['cart', 'address']))
        if (currentStep === 'payment')
            setPassStep(new Set(['cart', 'address', 'delivery']))
    }, [currentStep])

    const stepComponents = useMemo(
        () => [
            {
                title: 'Cart',
                subtitle: 'Review your items',
                component: <CartPage className="w-full" />,
                count: cart?.cartItems?.length,
                stepKey: 'cart' as StepKey,
            },
            {
                title: (
                    <>
                        Shipping Address{' '}
                        {addresses?.result?.length && (
                            <span className="font-medium">
                                ({addresses?.result?.length} addresses)
                            </span>
                        )}
                    </>
                ),
                subtitle: 'Select the address',
                component: (
                    <div className="relative mb-5 flex max-h-96 w-full flex-col gap-5">
                        {addresses?.result?.length ? (
                            <>
                                <div className="absolute -top-9 end-0 z-50 -translate-y-1/2">
                                    <AddNewAddressBtn addToCart />
                                </div>
                                <div className="overflow-y-auto pe-5">
                                    <ChooseAnAddress
                                        addresses={addresses?.result}
                                        onSelectAddress={(addressId) =>
                                            router.push({
                                                pathname: '/cart',
                                                query: {
                                                    step: 'address',
                                                    addressId,
                                                    ...queries,
                                                },
                                            })
                                        }
                                        addressId={addressId as string}
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="flex w-full flex-col items-center">
                                <div className="flex max-w-[30rem] flex-col items-center space-y-4">
                                    <Image
                                        src={'/icons/empty-address.svg'}
                                        alt=""
                                        width={250}
                                        height={200}
                                    />

                                    <p className="text-2xl font-semibold text-grayscale-950">
                                        Your Address Book is empty!
                                    </p>

                                    <p className="text-center text-sm font-medium text-grayscale-700">
                                        Looks like you haven’t added any
                                        addresses yet. Start by adding your
                                        address for faster and more accurate
                                        deliveries!
                                    </p>

                                    <AddNewAddressBtn
                                        addToCart
                                        className="bg-primary-700 px-4 text-white"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                ),
                stepKey: 'address',
            },
            {
                title: 'Delivery Method',
                subtitle: 'Select the delivery method',
                component: (
                    <DeliveryShipping
                        onChangeValue={(shipmentMethodId) =>
                            router.push({
                                pathname: '/cart',
                                query: {
                                    step: currentStep,
                                    shipmentMethodId,
                                    ...queries,
                                },
                            })
                        }
                        onChangeDay={(scheduleDateId) =>
                            router.push({
                                pathname: '/cart',
                                query: {
                                    step: currentStep,
                                    scheduleDateId,
                                    ...queries,
                                },
                            })
                        }
                    />
                ),
                stepKey: 'delivery',
            },
            {
                title: 'Payment',
                subtitle: 'Select the payment type',
                component: (
                    <SelectPayment
                        availablePaymentMethods={cart?.availablePaymentMethods}
                        selectedPaymentMethodId={
                            cart?.paymentMethodId ?? undefined
                        }
                        onSelect={(paymentMethodId) => {
                            if (paymentMethodId) {
                                partialAddInfo({ paymentMethodId })
                                router.push({
                                    pathname: '/cart',
                                    query: {
                                        step: 'payment',
                                        paymentMethodId,
                                        ...queries,
                                    },
                                })
                            }
                        }}
                    />
                ),
                stepKey: 'payment',
            },
        ],
        [
            cart,
            partialAddInfo,
            router,
            currentStep,
            addressId,
            shipmentMethodId,
            scheduleDateId,
        ]
    )

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 py-16">
            <div className="flex gap-6">
                <div className="flex flex-1 flex-col bg-white">
                    {stepComponents.map(
                        ({ title, subtitle, component, count, stepKey }) => (
                            <StepVertical
                                key={stepKey}
                                title={
                                    <>
                                        {title}
                                        {stepKey === currentStep &&
                                            count !== undefined && (
                                                <span className="font-normal">
                                                    ({count} items)
                                                </span>
                                            )}
                                    </>
                                }
                                subtitle={subtitle}
                                active={currentStep === stepKey}
                                finish={passStep.has(stepKey as StepKey)}
                                onChangeActive={() =>
                                    router.push({
                                        pathname: '/cart',
                                        query: {
                                            step: stepKey,
                                            ...queries,
                                        },
                                    })
                                }
                                component={component}
                                disable={passStep.has(stepKey as StepKey)}
                                className="last:border-none"
                            />
                        )
                    )}
                </div>
                <OrderSummary
                    className="relative w-full !max-w-[26.31rem] lg:sticky lg:top-10 lg:mx-auto"
                    disabledButton={
                        !cart?.cartItems?.length ||
                        (currentStep === 'address' && !addressId) ||
                        (currentStep === 'delivery' &&
                            (!shipmentMethodId || !scheduleDateId)) ||
                        (currentStep === 'payment' && !paymentMethodId)
                    }
                    onClickHandle={checkoutHandle}
                />
            </div>
        </ContainerPrimary>
    )
}
