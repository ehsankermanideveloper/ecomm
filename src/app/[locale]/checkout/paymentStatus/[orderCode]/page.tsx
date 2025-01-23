'use client'
import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import AuthLayout from '@/layout/AuthLayout'
import { redirect } from '@/navigation'
import { usePaymentStatus } from '@/queries/order/orderStatus'

export default function Page({
    params,
}: {
    params: { orderCode: string; locale: string }
}) {
    const orderCode = params?.orderCode

    const { data, isLoading } = usePaymentStatus(orderCode as string)

    const orderData = data?.result

    if (orderCode && orderData)
        return (
            <div className="flex flex-col items-center justify-center lg:pb-10 lg:pt-24">
                <AuthLayout>
                    <PaymentStatus
                        isLoading={isLoading}
                        orderData={orderData}
                    />
                </AuthLayout>
            </div>
        )

    redirect({ href: '/', locale: params?.locale as string })
}
