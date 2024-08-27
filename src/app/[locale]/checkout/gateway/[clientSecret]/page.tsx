'use client'

import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useRouter } from '@/navigation'

type Props = { params: { clientSecret: string } }

export default function Gateway({ params }: Props) {
    const { push } = useRouter()
    const { clientSecret } = params
    if (!clientSecret) push('/cart')

    if (clientSecret)
        return (
            <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
                <HeaderWithBackBtn
                    urlLink={`/checkout/payment`}
                    title="Payment Gateway"
                />

                <Stripe clientSecret={clientSecret} />
            </div>
        )
}
