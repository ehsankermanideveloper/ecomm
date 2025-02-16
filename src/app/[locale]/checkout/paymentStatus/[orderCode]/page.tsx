import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import Header from '@/components/headers/header'
import { SkeletonCard } from '@/components/loading/skeleton'
import AuthLayout from '@/layout/AuthLayout'
import { redirect } from '@/navigation'
import { usePaymentStatus } from '@/queries/order/orderStatus'
import React from 'react'

export default function Page({
    params,
}: {
    params: { orderCode: string; locale: string }
}) {
    const orderCode = params?.orderCode

    if (orderCode)
        return (
            <div className="flex flex-col items-center justify-center lg:pb-10 lg:pt-24">
               
                <React.Suspense fallback={<SkeletonCard />}>

                    <AuthLayout>
               <Header mobile mobileMenu/>
               

                        <PaymentStatus orderCode={orderCode} className='mt-14'  />
               
                    </AuthLayout>
                </React.Suspense>
            </div>
        )

    redirect({ href: '/', locale: params?.locale as string })
}
