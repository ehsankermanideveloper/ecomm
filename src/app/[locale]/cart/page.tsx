'use client'

import CartPage from '@/components/checkout/cart/cartPage'
import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PageTitle from '@/components/checkout/pageTitle'
import ContainerPrimary from '@/components/containers/primary'
import { selectAuth } from '@/redux/auth/authSlice'
import { selectCart } from '@/redux/cart/cartSlice'
import { useSelector } from 'react-redux'

export default function Cart() {
    const userData = useSelector(selectAuth)
    const user = userData?.user
    const cartData = useSelector(selectCart)
    const cart = cartData?.cart

    const link = user ? '/checkout/address' : 'auth?backUrl=/checkout/address'

    return (
        <ContainerPrimary className="relative flex w-full flex-col gap-6 pb-20">
            <PageTitle title={`Shipping Cart (${cart?.cartItems?.length})`} />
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
