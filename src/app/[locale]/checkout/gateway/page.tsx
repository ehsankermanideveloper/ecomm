import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentGateway from '@/components/checkout/paymentGateway'

export default function Gateway() {
    return (
        <div className="relative  flex w-full max-w-[1440px] flex-col gap-6 pb-20 mx-auto px-5">
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentGateway className="w-full " />
                <OrderSummary
                    url="#"
                    className="mx-auto lg:sticky"
                />
            </div>
        </div>
    )
}
