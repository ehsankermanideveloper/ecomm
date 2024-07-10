import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentPage from '@/components/checkout/payment'

export default function payment() {
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 pb-20 px-5">
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentPage className="w-full" />
                <OrderSummary
                    url="/checkout/gateway"
                    className="mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
