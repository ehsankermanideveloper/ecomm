'use client'

import ContainerPrimary from '@/components/containers/primary'
import Image from '@/components/image'
import StepHorizontal from '@/components/step/StepHorizontal'
import StepVertical from '@/components/step/StepVertical'
import useResponsive from '@/lib/useResponsive'
import { useRouter } from '@/navigation'
import { useAddresses } from '@/queries/addresses/addresses'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import { format } from 'date-fns'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AddNewAddressBtn from '../address/components/AddNewAddressBtn'
import OrderSummary from './OrderSummary'
import AuthLayout from '@/layout/AuthLayout'
import useUserData from '@/queries/user/useUserData'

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

const STEPS: Record<StepKey, { next: StepKey | null; index: number }> = {
    cart: { next: 'address', index: 0 },
    address: { next: 'delivery', index: 1 },
    delivery: { next: 'payment', index: 2 },
    payment: { next: null, index: 3 },
}

const filterValidParams = (params: Record<string, any>) => {
    const filtered: Record<string, string> = {}
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            filtered[key] = value
        }
    })
    return filtered
}

export default function Cart() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [shipmentDay, setShipmentDay] = useState<string>()
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const { cart, partialAddInfo } = useCartActions()
    const { addresses, refetch: refetchAddressess } = useAddresses()

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { status: userStatus } = useUserData()

    const currentStep = (searchParams.get('step') as StepKey) || 'cart'
    const params = useMemo(
        () => ({
            addressId: searchParams.get('addressId') || undefined,
            shipmentMethodId: searchParams.get('shipmentMethodId') || undefined,
            paymentMethodId: searchParams.get('paymentMethodId') || undefined,
            shipmentDay: searchParams.get('shipmentDay') || undefined,
        }),
        [searchParams]
    )

    const [passedSteps, setPassedSteps] = useState<Set<StepKey>>(new Set())

    const navigateToStep = useCallback(
        (step: StepKey, additionalParams = {}) => {
            const query = filterValidParams({
                ...params,
                step,
                ...additionalParams,
            })
            router.push({ pathname: '/cart', query }, { scroll: false })
            setPassedSteps((prev) => new Set(prev).add(currentStep))
        },
        [params, currentStep]
    )

    useEffect(() => {
        const stepIndex = STEPS[currentStep].index
        setPassedSteps(
            new Set(
                Object.keys(STEPS)
                    .filter((key) => STEPS[key as StepKey].index < stepIndex)
                    .map((key) => key as StepKey)
            )
        )
    }, [currentStep])

    useEffect(() => {
        if (userStatus === 'succeeded') refetchAddressess()
    }, [userStatus])

    const handleSubmit = useCallback(async () => {
        try {
            const placeOrderData = await placeOrderAPI()
            const orderRoutes: Record<TypeOfPlaceOrder, string> = {
                [TypeOfPlaceOrder.STRIPE]: `/checkout/gateway/${placeOrderData?.data?.clientSecret}/${placeOrderData?.data?.orderId}`,
                [TypeOfPlaceOrder.ON_DELIVERY]: `/checkout/paymentStatus/${placeOrderData.orderCode}`,
                [TypeOfPlaceOrder.BANK_TRANSFER]: `/checkout/paymentPending/${placeOrderData.orderCode}`,
            }
            if (placeOrderData?.type) {
                router.push(orderRoutes[placeOrderData.type] as any)
            }
        } catch (error) {
            console.error('Error placing order:', error)
        }
    }, [router])

    const handleCheckout = useCallback(async () => {
        setIsLoading(true)
        try {
            if (params.paymentMethodId) {
                await handleSubmit()
            } else {
                const nextStep = STEPS[currentStep].next
                if (nextStep) navigateToStep(nextStep)
            }
        } catch (error) {
            console.error('Error in checkout:', error)
        } finally {
            setIsLoading(false)
        }
    }, [currentStep, params.paymentMethodId, handleSubmit, navigateToStep])

    const CartStep = () => <CartPage className="w-full" />
    const AddressStep = () => (
        <div className="relative mb-5 flex w-full flex-col lg:max-h-96 lg:gap-5">
            {addresses?.result?.length ? (
                <>
                    <div className="-top-9 end-0 -translate-y-1/2 lg:absolute lg:z-50">
                        <AddNewAddressBtn addToCart className="w-full" />
                    </div>
                    <div className="overflow-y-auto lg:pe-5">
                        <ChooseAnAddress
                            addresses={addresses?.result || []}
                            onChangeAddress={(addressId) =>
                                navigateToStep('address', { addressId })
                            }
                            addressId={params.addressId}
                        />
                    </div>
                </>
            ) : (
                <div className="flex w-full flex-col items-center gap-4">
                    <Image
                        src="/icons/empty-address.svg"
                        alt=""
                        width={250}
                        height={200}
                    />
                    <p className="text-2xl font-semibold text-grayscale-950">
                        {t('address-empty')}
                    </p>
                    <p className="text-center text-sm font-medium text-grayscale-700">
                        {t('address-empty-message')}
                    </p>
                    <AddNewAddressBtn
                        addToCart
                        className="bg-primary-700 px-4 text-white"
                    />
                </div>
            )}
        </div>
    )
    const DeliveryStep = () => (
        <DeliveryShipping
            onChangeDay={(shipmentDay) => {
                setShipmentDay(format(shipmentDay!, 'yyyy-MM-dd'))
            }}
            onChangeValue={(shipmentMethodId) =>
                navigateToStep(currentStep, { shipmentMethodId })
            }
        />
    )
    const PaymentStep = () => (
        <SelectPayment
            availablePaymentMethods={cart?.availablePaymentMethods}
            selectedPaymentMethodId={cart?.paymentMethodId!}
            onSelect={async (paymentMethodId) => {
                if (paymentMethodId) {
                    await partialAddInfo({ paymentMethodId })
                    navigateToStep('payment', { paymentMethodId })
                }
            }}
        />
    )

    const stepComponents = useMemo(
        () => [
            {
                title: t('cart'),
                subtitle: t('cart-review'),
                component: <CartStep />,
                count: cart?.cartItems?.length,
                stepKey: 'cart' as StepKey,
            },
            {
                title: (
                    <>
                        {t('shipping-address')}{' '}
                        {addresses?.result?.length && (
                            <span className="font-medium">
                                ({addresses?.result?.length} {t('addresses')})
                            </span>
                        )}
                    </>
                ),
                subtitle: t('address-select'),
                component: <AddressStep />,
                stepKey: 'address' as StepKey,
            },
            {
                title: t('delivery-method'),
                subtitle: t('delivery-method-select'),
                component: <DeliveryStep />,
                stepKey: 'delivery' as StepKey,
            },
            {
                title: t('payment'),
                subtitle: t('payment-select'),
                component: <PaymentStep />,
                stepKey: 'payment' as StepKey,
            },
        ],
        [cart, addresses, t, params, navigateToStep, partialAddInfo]
    )

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-16 lg:flex-row lg:pt-16">
            <AuthLayout>
                <div className="sticky top-0 z-30 flex flex-1 justify-center border-b border-grayscale-200 bg-white pb-16 pt-8 lg:relative lg:flex-col lg:border-b-0 lg:pb-0">
                    {stepComponents.map(
                        ({ title, subtitle, component, count, stepKey }) =>
                            isDesktop ? (
                                <StepVertical
                                    key={`vertical-${stepKey}`}
                                    title={
                                        <>
                                            {title}
                                            {stepKey === currentStep &&
                                                count !== undefined && (
                                                    <span className="font-normal">
                                                        ({count} {t('items')})
                                                    </span>
                                                )}
                                        </>
                                    }
                                    subtitle={subtitle}
                                    active={currentStep === stepKey}
                                    finish={passedSteps.has(stepKey)}
                                    onChangeActive={() =>
                                        navigateToStep(stepKey)
                                    }
                                    component={component}
                                    disable={passedSteps.has(stepKey)}
                                    className="last:border-none"
                                />
                            ) : (
                                <StepHorizontal
                                    key={`horizontal-${stepKey}`}
                                    title={t(stepKey)}
                                    active={currentStep === stepKey}
                                    finish={passedSteps.has(stepKey)}
                                    onChangeActive={() =>
                                        navigateToStep(stepKey)
                                    }
                                    disable={passedSteps.has(stepKey)}
                                    className="last:min-w-0"
                                />
                            )
                    )}
                </div>

                {!isDesktop && (
                    <div className="my-5">
                        {currentStep === 'cart' && <CartStep />}
                        {currentStep === 'address' && <AddressStep />}
                        {currentStep === 'delivery' && <DeliveryStep />}
                        {currentStep === 'payment' && <PaymentStep />}
                    </div>
                )}

                <OrderSummary
                    className="relative mt-10 w-full lg:sticky lg:top-10 lg:mt-0 lg:!max-w-[26.31rem]"
                    disabledButton={
                        !cart?.cartItems?.length ||
                        (currentStep === 'address' && !params.addressId) ||
                        (currentStep === 'delivery' &&
                            (!params.shipmentMethodId || !shipmentDay)) ||
                        (currentStep === 'payment' && !params.paymentMethodId)
                    }
                    onClickHandle={handleCheckout}
                    cart={cart!}
                    isLoading={isLoading}
                />
            </AuthLayout>
        </ContainerPrimary>
    )
}
