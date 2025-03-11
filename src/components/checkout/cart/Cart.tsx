'use client'
import ContainerPrimary from '@/components/containers/primary'
import StepVertical from '@/components/step/StepVertical'
import { useCartActions } from '@/queries/cart/useCart'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import PageTitle from '../pageTitle'
import CartPage from './cartPage'
import OrderSummary from './OrderSummary'

export default function Cart() {
    const t = useTranslations()
    const { cart } = useCartActions()

    const link = '/checkout/address'

    const [step, setStep] = useState<
        'cart' | 'address' | 'delivery' | 'payment'
    >('cart')

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-20">
            <PageTitle
                title={`${t('shopping-cart')} (${cart?.cartItems?.length})`}
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <CartPage className="w-full" />
                <OrderSummary
                    url={link}
                    className="relative w-full lg:sticky lg:top-0 lg:mx-auto"
                />
            </div>

            <div className="flex flex-col bg-white">
                <StepVertical
                    title="Cart"
                    subtitle="Review your items"
                    active={step === 'cart'}
                    onChangeActive={() => setStep('cart')}
                    component={<>Cart</>}
                />

                <StepVertical
                    title={
                        <>
                            <strong>Shipping Address</strong> (2 addresses)
                        </>
                    }
                    subtitle="Select the address"
                    active={step === 'address'}
                    onChangeActive={() => setStep('address')}
                    component={<>Address</>}
                />
            </div>
        </ContainerPrimary>
    )
}
