'use client'

import ContainerPrimary from '@/components/containers/primary'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import StepHorizontal from '@/components/step/StepHorizontal'

import StepVertical from '@/components/step/StepVertical'
import AuthLayout from '@/layout/AuthLayout'
import useResponsive from '@/lib/useResponsive'

import { dashboardCTX } from '@/appProviders'
import HeaderMobileMinimal from '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'
import { cn } from '@/lib/utils'
import { useAddresses } from '@/queries/addresses/addresses'
import {
    GetDeliveryDate,
    getDeliveryDateAPI,
    placeOrderAPI,
    TypeOfPlaceOrder,
    useCartActions,
} from '@/queries/cart/useCart'
import useUserData from '@/queries/user/useUserData'
import { selectModalState } from '@/redux/modal/modalSlice'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import AddNewAddressBtn from '../address/components/AddNewAddressBtn'
import DeliveryShipping from '../address/components/delivery-shipping'
import SelectPayment from '../payment/components/selectPayment'
import CartPage from './cartPage'

import NoCart from './components/NoCart'
import OrderSummary from './OrderSummary'
import PaymentPendingSkeleton from '../paymentPending/PaymentPendingSkeleton'
import CartStatusChangesModalHost from '../cartStatusChangesModal/CartStatusChangesModalHost'
import { CheckoutSkeleton } from './CheckoutSkeleton'

export enum StepKey {
    cart = 'cart',
    address = 'address',
    delivery = 'delivery',
    payment = 'payment',
}

enum HeaderContent {
    'cart' = '',
    'address' = 'Select Shipping Address',
    'delivery' = 'Select Delivery Method',
    'payment' = 'Select Payment Method',
}

export const STEPS: Record<StepKey, { next: StepKey | null; index: number }> = {
    cart: { next: StepKey.address, index: 0 },
    address: { next: StepKey.delivery, index: 1 },
    delivery: { next: StepKey.payment, index: 2 },
    payment: { next: null, index: 3 },
}

export default function Cart({ step }: { step: StepKey }) {
    const { setModal } = useShowModal()
    const { component } = useSelector(selectModalState)
    const { locale } = useParams()
    const { status: userStatus } = useUserData()
    const router = useRouter()
    const { isDesktop, mounted } = useResponsive()
    const t = useTranslations()
    const { cart, refetch, loading } = useCartActions()
    const [currentStep, setCurrentStep] = useState<StepKey>(StepKey.cart)
    const stepRefs = useRef<(HTMLDivElement | null)[]>([])

    const { setHeader } = useContext(dashboardCTX) || {}
    const prevStepRef = useRef<string | undefined>(undefined)

    useEffect(() => {
        if (prevStepRef.current !== (step as string | undefined)) {
            prevStepRef.current = step as string | undefined
            refetch()
        }
    }, [step])

    useEffect(() => {
        refetch()
    }, [])

    useEffect(() => {
        const timer = setTimeout(() => {
            if (
                ['address', 'delivery', 'payment'].includes(step as string) &&
                userStatus !== 'succeeded' &&
                component !== 'auth'
            ) {
                setModal('auth', '/cart')
            }
        }, 500)
        return () => {
            clearTimeout(timer)
        }
    }, [step, userStatus])

    useEffect(() => {
        if (setHeader) setHeader({ title: '', backUrl: '' })
    }, [setHeader])

    const handleScrollToStep = (index: number) => {
        const ref = stepRefs.current[index]
        if (ref && isDesktop) {
            ref.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            })
        }
    }

    const { addresses, isAddressesPending } = useAddresses()

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [passedSteps, setPassedSteps] = useState<Set<StepKey>>(new Set())

    const { data: deliveryDates } = useQuery({
        queryKey: ['DeliveryDate'],
        queryFn: async (): Promise<GetDeliveryDate> =>
            await getDeliveryDateAPI(cart?.shipmentMethodId as string),
        placeholderData: keepPreviousData,
        enabled: !!cart?.shipmentMethodId,
    })

    const navigateToStep = (step: StepKey) => {
        router.push(`/${locale}/cart/${step}`, { scroll: false })
        setPassedSteps((prev) => new Set(prev).add(currentStep))
    }

    useEffect(() => {
        if (currentStep) {
            const stepIndex = STEPS[currentStep].index
            setPassedSteps(
                new Set(
                    Object.keys(STEPS)
                        .filter(
                            (key) => STEPS[key as StepKey].index < stepIndex
                        )
                        .map((key) => key as StepKey)
                )
            )
        }
    }, [currentStep])

    const handleSubmit = useCallback(async () => {
        setIsLoading(true)
        try {
            const placeOrderData = await placeOrderAPI().then((res) => {
                if (res?.success) return res
                else
                    toast.warn(
                        <div
                            dangerouslySetInnerHTML={{
                                __html: `${res?.snackbar?.message.replace(/(\d+)-/g, '<br />$1-')}`,
                            }}
                        />,
                        { position: 'top-center' }
                    )
            })

            if (!placeOrderData?.success) {
                setIsLoading(false)
                return
            }

            const orderRoutes: Record<TypeOfPlaceOrder, string> = {
                [TypeOfPlaceOrder.STRIPE]: `/${locale}/checkout/gateway/${placeOrderData?.data?.clientSecret}/${placeOrderData?.orderCode}`,
                [TypeOfPlaceOrder.NAQD_PAY]: `${placeOrderData?.data?.paymentUrl}`,
                [TypeOfPlaceOrder.ON_DELIVERY]: `/${locale}/checkout/paymentStatus/${placeOrderData?.orderCode}`,
                [TypeOfPlaceOrder.BANK_TRANSFER]: `/${locale}/checkout/paymentPending/${placeOrderData?.orderCode}`,
            }
            refetch()
            if (placeOrderData?.type) {
                router.push(orderRoutes[placeOrderData.type] as any)
                setIsLoading(false)
            }
        } catch (error) {
            console.error('Error placing order:', error)
        }
    }, [])

    const selectedStripe = (): boolean => {
        if (
            cart?.paymentMethodId ===
            cart?.availablePaymentMethods?.filter(
                (item: any) => item?.handlerName === 'STRIPE'
            )?.[0]?.id
        )
            return true
        return false
    }

    const handleCheckout = useCallback(async () => {
        try {
            if (currentStep === 'payment' && selectedStripe()) {
                document.getElementById('stripeSubmitButton')?.click()
                return
            }
            if (currentStep === 'payment' && cart?.paymentMethodId) {
                await handleSubmit()
            } else {
                const nextStep = STEPS[currentStep].next
                if (nextStep) navigateToStep(nextStep)
            }
        } catch (error) {
            console.error('Error in checkout:', error)
        }
    }, [currentStep, cart?.paymentMethodId])

    const stepComponents = [
        {
            title: t('cart'),
            subtitle: t('cart-review'),
            component: <CartPage className="w-full" />,
            count: cart?.cartItems?.length,
            stepKey: 'cart' as StepKey,
        },
        {
            title: (
                <div className="flex items-center">
                    {t('shipping-address')}
                    {addresses?.result && addresses?.result?.length > 0 && (
                        <>
                            <span className="font-medium">
                                ({addresses?.result?.length} {t('addresses')})
                            </span>
                            {currentStep === 'address' && (
                                <AddNewAddressBtn
                                    addToCart
                                    className="me-5 ms-auto"
                                />
                            )}
                        </>
                    )}
                </div>
            ),
            subtitle: t('address-select'),
            component: '<AddressStep />',
            stepKey: 'address' as StepKey,
        },
        {
            title: t('delivery-method'),
            subtitle: t('delivery-method-select'),
            component: <DeliveryShipping />,
            stepKey: 'delivery' as StepKey,
        },
        {
            title: t('payment'),
            subtitle: t('payment-select'),
            component: <SelectPayment />,
            stepKey: 'payment' as StepKey,
        },
    ]

    useEffect(() => {
        if (step !== currentStep) {
            stepComponents?.map((step, index) => {
                if (step.stepKey === currentStep) {
                    handleScrollToStep(index)
                }
            })
            if (!step) setCurrentStep(StepKey.cart)
            else setCurrentStep(step as StepKey)
        }
    }, [step])

    if (!cart?.cartItems?.length && !loading && mounted)
        return (
            <div className="bg-[#F5F5F5]">
                <HeaderMobileMinimal />
                <ContainerPrimary
                    className={cn(
                        'relative flex w-full flex-col gap-6 lg:flex-row',
                        step === 'payment' ? '' : 'pb-16 lg:pt-16'
                    )}
                >
                    {step === 'payment' ? (
                        <PaymentPendingSkeleton className="rounded-3xl max-lg:mt-10" />
                    ) : (
                        <NoCart />
                    )}
                </ContainerPrimary>
            </div>
        )
    if (cart?.cartItems?.length && mounted)
        return (
            <div
                className={cn(
                    !isDesktop &&
                        currentStep !== 'cart' &&
                        'fixed bottom-0 left-0 right-0 top-0 z-[51] overflow-y-auto'
                )}
            >
                <CartStatusChangesModalHost />
                {currentStep === 'cart' ? (
                    <HeaderMobileMinimal />
                ) : (
                    <HeaderMobile
                        component={
                            <span className="w-full text-center text-base font-semibold text-grayscale-950">
                                {HeaderContent[currentStep]}
                            </span>
                        }
                    />
                )}
                <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-60 lg:flex-row lg:items-start lg:pt-16">
                    <div className="sticky top-0 z-30 flex flex-1 justify-center border-b border-grayscale-200 bg-white pb-10 pt-20 lg:relative lg:top-0 lg:flex-col lg:border-b-0 lg:pb-0 lg:pt-0">
                        {stepComponents?.map(
                            (
                                { title, subtitle, component, count, stepKey },
                                index
                            ) =>
                                isDesktop ? (
                                    <StepVertical
                                        ref={(el: HTMLDivElement) => {
                                            stepRefs.current[index] = el
                                        }}
                                        key={`vertical-${stepKey}`}
                                        titleStep={
                                            <>
                                                {title}
                                                {stepKey === currentStep &&
                                                    count !== undefined && (
                                                        <span className="font-normal underline">
                                                            ({count}{' '}
                                                            {t('items')})
                                                        </span>
                                                    )}
                                            </>
                                        }
                                        subtitle={subtitle}
                                        active={currentStep === stepKey}
                                        finish={passedSteps.has(stepKey)}
                                        onChangeActive={() => {
                                            navigateToStep(stepKey)
                                        }}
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
                            {currentStep === 'cart' ? (
                                <CartPage className="w-full" />
                            ) : (
                                <AuthLayout>
                                    {/* {currentStep === 'address' && <AddressStep />} */}
                                    {currentStep === 'delivery' && (
                                        <DeliveryShipping />
                                    )}
                                    {currentStep === 'payment' && (
                                        <SelectPayment />
                                    )}
                                </AuthLayout>
                            )}
                        </div>
                    )}
                    <OrderSummary
                        step={currentStep}
                        className="relative mt-10 w-full lg:sticky lg:top-10 lg:mt-0 lg:!max-w-[26.31rem]"
                        disabledButton={
                            (currentStep === 'address' && isAddressesPending) ||
                            (currentStep === 'address' &&
                                addresses?.result?.length == 0) ||
                            !cart?.cartItems?.length ||
                            (currentStep === 'address' && !cart?.address?.id) ||
                            (currentStep === 'delivery' &&
                                !cart?.scheduleDate) ||
                            (currentStep === 'delivery' &&
                                cart?.scheduleDate &&
                                !deliveryDates?.result
                                    ?.map((date) => date.date)
                                    .includes(cart?.scheduleDate)) ||
                            (currentStep === 'payment' &&
                                !cart?.paymentMethodId)
                        }
                        submit={currentStep === 'payment' && selectedStripe()}
                        onClickHandle={handleCheckout}
                        summary={cart?.summary}
                        isLoading={
                            isLoading ||
                            (currentStep === 'address' && isAddressesPending)
                        }
                    />
                </ContainerPrimary>
            </div>
        )
}
