import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentPage from '@/components/checkout/payment'
import HeaderWithBackBtn from '@/components/header/HeaderWithBackBtn'

export default function payment(props) {
    const { locale } = props?.params

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/${locale}/checkout/address`}
                title="Payment Method"
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentPage className="w-full" />
                <OrderSummary
                    url={`/${locale}/checkout/gateway`}
                    className="mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
