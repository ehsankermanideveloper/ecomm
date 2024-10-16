'use client'
import ContainerPrimary from '@/components/containers/primary'
import { useCartActions } from '@/queries/cart/useCart'
import { useUserData } from '@/queries/user/getUserData'
import PageTitle from '../pageTitle'
import CartPage from './cartPage'
import OrderSummary from './OrderSummary'

export default function Cart() {
    const { userData } = useUserData()
    const user = userData
    const cartData = useCartActions()
    const cart = cartData?.cart?.result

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
