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
import useResponsive from '@/lib/useResponsive'
import StepHorizontal from '@/components/step/StepHorizontal'
import { format, formatISO } from 'date-fns'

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
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const { cart, partialAddInfo } = useCartActions()

    const { addresses } = useAddresses()

    const currentStep = (searchParams.get('step') as StepKey) || 'cart'
    const addressId = searchParams.get('addressId')
    const shipmentMethodId = searchParams.get('shipmentMethodId')
    const paymentMethodId = searchParams.get('paymentMethodId')
    const scheduleDate = searchParams.get('scheduleDate')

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

    const Cart = () => <CartPage className="w-full" />

    const Addresses = () => (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-96 lg:gap-5">
            {addresses?.result?.length ? (
                <>
                    <div className="-top-9 end-0 -translate-y-1/2 lg:absolute lg:z-50">
                        <AddNewAddressBtn addToCart className="w-full" />
                    </div>
                    <div className="overflow-y-auto lg:pe-5">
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
                            Looks like you haven’t added any addresses yet.
                            Start by adding your address for faster and more
                            accurate deliveries!
                        </p>

                        <AddNewAddressBtn
                            addToCart
                            className="bg-primary-700 px-4 text-white"
                        />
                    </div>
                </div>
            )}
        </div>
    )
    const Delivery = () => (
        <DeliveryShipping
            onChangeDate={(scheduleDate) => {
                if (scheduleDate)
                    router.push({
                        pathname: '/cart',
                        query: {
                            step: currentStep,
                            scheduleDate: format(scheduleDate, 'yyyy-MMM-dd'),
                            ...queries,
                        },
                    })
            }}
            onChangeValue={(shipmentMethodId) => {
                if (shipmentMethodId)
                    router.push({
                        pathname: '/cart',
                        query: {
                            step: currentStep,
                            shipmentMethodId,
                            ...queries,
                        },
                    })
            }}
        />
    )
    const Payment = () => (
        <SelectPayment
            availablePaymentMethods={cart?.availablePaymentMethods}
            selectedPaymentMethodId={cart?.paymentMethodId ?? undefined}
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
    )

    const stepComponents = useMemo(
        () => [
            {
                title: 'Cart',
                subtitle: 'Review your items',
                component: <Cart />,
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
                component: <Addresses />,
                stepKey: 'address',
            },
            {
                title: 'Delivery Method',
                subtitle: 'Select the delivery method',
                component: <Delivery />,
                stepKey: 'delivery',
            },
            {
                title: 'Payment',
                subtitle: 'Select the payment type',
                component: <Payment />,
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
            scheduleDate,
        ]
    )

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-16 lg:flex-row lg:pt-16">
            <div className="sticky top-0 z-30 flex flex-1 justify-center border-b border-grayscale-200 bg-white pb-16 pt-8 lg:relative lg:flex-col lg:justify-start lg:border-b-0 lg:pb-0">
                {stepComponents?.map(
                    ({ title, subtitle, component, count, stepKey }, index) => (
                        <>
                            {isDesktop ? (
                                <StepVertical
                                    key={'vertical' + stepKey}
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
                            ) : (
                                <StepHorizontal
                                    key={stepKey}
                                    title={
                                        <>
                                            {index === 0 && 'Cart'}
                                            {index === 1 && 'Address'}
                                            {index === 2 && 'Delivery'}
                                            {index === 3 && 'Payment'}
                                        </>
                                    }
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
                                    disable={passStep.has(stepKey as StepKey)}
                                    className="last:min-w-0"
                                />
                            )}
                        </>
                    )
                )}
            </div>

            {!isDesktop && (
                <div className="my-5">
                    {currentStep === 'cart' && <Cart />}
                    {currentStep === 'address' && <Addresses />}
                    {currentStep === 'delivery' && <Delivery />}
                    {currentStep === 'payment' && <Payment />}
                </div>
            )}

            <OrderSummary
                className="relative mt-10 w-full lg:sticky lg:top-10 lg:mx-auto lg:mt-0 lg:!max-w-[26.31rem]"
                disabledButton={
                    !cart?.cartItems?.length ||
                    (currentStep === 'address' && !addressId) ||
                    (currentStep === 'delivery' &&
                        (!shipmentMethodId || !scheduleDate)) ||
                    (currentStep === 'payment' && !paymentMethodId)
                }
                onClickHandle={checkoutHandle}
                cart={cart!}
            />
        </ContainerPrimary>
    )
}
