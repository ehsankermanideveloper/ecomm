import PaymentPage from '@/components/checkout/payment'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'

export default function Payment() {
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/address`}
                title="Payment Method"
            />
            <PaymentPage className="w-full" />
        </div>
    )
}
