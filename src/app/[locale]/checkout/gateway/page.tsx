import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'

export default function Gateway() {
    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/payment`}
                title="Payment Gateway"
            />

            <Stripe />
        </div>
    )
}
