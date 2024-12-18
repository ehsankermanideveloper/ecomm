'use client'
import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import AuthLayout from '@/layout/AuthLayout'
import { redirect } from '@/navigation'
import { useParams } from 'next/navigation'

export default function Page({ params }: { params: { orderCode: string } }) {
    const { locale } = useParams()
    const orderCode = params?.orderCode
    if (orderCode)
        return (
            <div className="flex flex-col items-center justify-center lg:pb-10 lg:pt-24">
                <AuthLayout>
                    <PaymentStatus />
                </AuthLayout>
            </div>
        )

    redirect({ href: '/', locale: locale as string })
}
