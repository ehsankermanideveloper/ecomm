import CartPage from '@/components/checkout/cart/cartPage'
import OrderSummary from '@/components/checkout/cart/OrderSummary'

type CartProps = {}

export default function Cart(props: CartProps) {
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 pb-20">
            <div className="col-span-12 p-4 pt-6 text-xl font-bold -tracking-[0.4] text-[#070707] lg:text-3xl">
                Shipping Cart
            </div>
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <CartPage className="w-full" />
                <OrderSummary className="relative mx-auto max-w-[430px] lg:sticky lg:top-0" />
            </div>
        </div>
    )
}
