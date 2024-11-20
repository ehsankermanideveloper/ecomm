'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useCartActions } from '@/queries/cart/useCart'
import PageTitle from '../pageTitle'
import CartPage from './cartPage'
import OrderSummary from './OrderSummary'
import useUserData from '@/queries/auth/useUserData'
import { useTranslations } from 'next-intl'

export default function Cart() {
    const t = useTranslations()
    const { user } = useUserData()
    const cartData = useCartActions()
    const cart = cartData?.cart?.result

    const link = user ? '/checkout/address' : 'auth?backUrl=/checkout/address'

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-20">
            <PageTitle
                title={`${t('shipping-cart')} (${cart?.cartItems?.length})`}
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <CartPage className="w-full" />
                <OrderSummary
                    url={link}
                    className="relative mx-auto max-w-[26.875rem] lg:sticky lg:top-0"
                />
            </div>
        </ContainerPrimary>
    )
}
