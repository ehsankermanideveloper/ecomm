'use client'

import ContainerPrimary from '@/components/containers/primary'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import StepHorizontal from '@/components/step/StepHorizontal'
import StepVertical from '@/components/step/StepVertical'
import useResponsive from '@/lib/useResponsive'
import { useRouter } from '@/navigation'
import { AddressType, useAddresses } from '@/queries/addresses/addresses'
import {
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import DeliveryShipping from '../address/components/delivery-shipping'
import SelectPayment from '../payment/components/selectPayment'
import CartPage from './cartPage'
import AddressStep from './components/AddressStep'
import NoCart from './components/NoCart'
import OrderSummary from './OrderSummary'
import { type CartData } from '@/redux/cart/cartSlice'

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
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    const router = useRouter()
    const searchParams = useSearchParams()
    const { isDesktop } = useResponsive()
    const t = useTranslations()
    const { cart, partialAddInfo } = useCartActions()
    const { addresses, refetch: refetchAddresses } = useAddresses()

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { status: userStatus } = useUserData()

    const currentStep = (searchParams.get('step') as StepKey) || 'cart'

    const [passedSteps, setPassedSteps] = useState<Set<StepKey>>(new Set())

    const navigateToStep = useCallback(
        (step: StepKey, additionalParams = {}) => {
            const query = filterValidParams({
                step,
                ...additionalParams,
            })
            router.push({ pathname: '/cart', query }, { scroll: false })
            setPassedSteps((prev) => new Set(prev).add(currentStep))
        },
        [currentStep]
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
        if (userStatus === 'succeeded') refetchAddresses()
    }, [userStatus])

    const handleSubmit = useCallback(async () => {
        setIsLoading(true)
        try {
            const placeOrderData = await placeOrderAPI()
            const orderRoutes: Record<TypeOfPlaceOrder, string> = {
                [TypeOfPlaceOrder.STRIPE]: `/checkout/gateway/${placeOrderData?.data?.clientSecret}/${placeOrderData.orderCode}`,
                [TypeOfPlaceOrder.ON_DELIVERY]: `/checkout/paymentStatus/${placeOrderData.orderCode}`,
                [TypeOfPlaceOrder.BANK_TRANSFER]: `/checkout/paymentPending/${placeOrderData.orderCode}`,
            }
            if (placeOrderData?.type) {
                router.push(orderRoutes[placeOrderData.type] as any)
                setIsLoading(false)
            }
        } catch (error) {
            console.error('Error placing order:', error)
        }
    }, [router])

    const handleCheckout = useCallback(async () => {
        try {
            if (currentStep === 'payment' && cart?.paymentMethodId) {
                await handleSubmit()
            } else {
                const nextStep = STEPS[currentStep].next
                if (nextStep) navigateToStep(nextStep)
            }
        } catch (error) {
            console.error('Error in checkout:', error)
        }
    }, [currentStep, cart?.paymentMethodId, handleSubmit, navigateToStep])

    const PaymentStep = () => (
        <SelectPayment
            availablePaymentMethods={cart?.availablePaymentMethods}
            selectedPaymentMethodId={cart?.paymentMethodId!}
        />
    )

    const stepComponents = useMemo(
        () => [
            {
                title: t('cart'),
                subtitle: t('cart-review'),
                component: <CartPage className="w-full" />,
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
                component: (
                    <AddressStep
                        addresses={addresses?.result as AddressType[]}
                        cart={cart as CartData}
                    />
                ),
                stepKey: 'address' as StepKey,
            },
            {
                title: t('delivery-method'),
                subtitle: t('delivery-method-select'),
                component: (
                    <DeliveryShipping
                        cart={cart as CartData}
                        partialAddInfo={partialAddInfo}
                    />
                ),
                stepKey: 'delivery' as StepKey,
            },
            {
                title: t('payment'),
                subtitle: t('payment-select'),
                component: <PaymentStep />,
                stepKey: 'payment' as StepKey,
            },
        ],
        [cart, addresses, t, navigateToStep, partialAddInfo]
    )

    return (
        <>
            <HeaderMobile />
            <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-16 lg:flex-row lg:pt-16">
                {cart?.cartItems?.length ? (
                    <>
                        <div className="sticky top-[4.4rem] z-30 flex flex-1 justify-center border-b border-grayscale-200 bg-white pb-16 pt-8 lg:relative lg:top-0 lg:flex-col lg:border-b-0 lg:pb-0">
                            {stepComponents.map(
                                ({
                                    title,
                                    subtitle,
                                    component,
                                    count,
                                    stepKey,
                                }) =>
                                    isDesktop ? (
                                        <StepVertical
                                            key={`vertical-${stepKey}`}
                                            title={
                                                <>
                                                    {title}
                                                    {stepKey === currentStep &&
                                                        count !== undefined && (
                                                            <span className="font-normal">
                                                                ({count}{' '}
                                                                {t('items')})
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
                                            component={
                                                stepKey == 'cart' ? (
                                                    component
                                                ) : (
                                                    <AuthLayout>
                                                        {component}
                                                    </AuthLayout>
                                                )
                                            }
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
                                {currentStep === 'cart' && (
                                    <CartPage className="w-full" />
                                )}
                                <AuthLayout>
                                    {currentStep === 'address' && (
                                        <AddressStep
                                            addresses={
                                                addresses?.result as AddressType[]
                                            }
                                            cart={cart as CartData}
                                        />
                                    )}
                                    {currentStep === 'delivery' && (
                                        <DeliveryShipping
                                            cart={cart as CartData}
                                            partialAddInfo={partialAddInfo}
                                        />
                                    )}
                                    {currentStep === 'payment' && (
                                        <PaymentStep />
                                    )}
                                </AuthLayout>
                            </div>
                        )}

                        <OrderSummary
                            className="relative mt-10 w-full lg:sticky lg:top-10 lg:mt-0 lg:!max-w-[26.31rem]"
                            disabledButton={
                                !cart?.cartItems?.length ||
                                (currentStep === 'address' &&
                                    !cart?.address?.id) ||
                                (currentStep === 'delivery' &&
                                    !cart?.scheduleDate) ||
                                (currentStep === 'payment' &&
                                    !cart?.paymentMethodId)
                            }
                            onClickHandle={handleCheckout}
                            summary={cart?.summary}
                            isLoading={isLoading}
                        />
                    </>
                ) : (
                    <NoCart />
                )}
            </ContainerPrimary>
        </>
    )
}
