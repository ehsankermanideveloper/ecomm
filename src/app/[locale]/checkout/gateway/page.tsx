import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentGateway from '@/components/checkout/paymentGateway'
import HeaderWithBackBtn from '@/components/header/HeaderWithBackBtn'

export default function Gateway(props) {
    const { locale } = props?.params
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/${locale}/checkout/payment`}
                title="Payment Gateway"
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentGateway className="w-full" />
                <OrderSummary url="#" className="mx-auto lg:sticky" />
            </div>
        </div>
    )
}
