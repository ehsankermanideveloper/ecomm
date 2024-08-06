import CartPage from '@/components/checkout/cart/cartPage'
import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PageTitle from '@/components/checkout/pageTitle'
import { Suspense } from 'react'

type CartProps = {
    params: { locale: string }
}

export default function Cart(props: CartProps) {
    const { locale } = props?.params
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <PageTitle title="Shipping Cart (2)" />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <CartPage className="w-full" />
                <OrderSummary
                    url={`/${locale}/checkout/address`}
                    className="relative mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
