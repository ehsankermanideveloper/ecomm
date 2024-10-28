'use client'
import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import { redirect } from '@/navigation'

export default function Page({ params }: { params: { orderCode: string } }) {
    const orderCode = params?.orderCode
    if (orderCode)
        return (
            <div className="flex flex-col items-center justify-center lg:pb-10 lg:pt-24">
                <PaymentStatus />
            </div>
        )

    redirect('/')
}
