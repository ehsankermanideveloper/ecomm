import PaymentStatus from '@/components/checkout/placeOrder/paymentStatus'
import Header from '@/components/headers/header'
import { SkeletonCard } from '@/components/loading/skeleton'
import AuthLayout from '@/layout/AuthLayout'
import { redirect } from '@/navigation'
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../../messages/${params.locale}.json`)

    return {
        title: t['payment-success'],
    }
}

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
                        <Header mobile mobileMenu />

                        <PaymentStatus
                            orderCode={orderCode}
                            className="mt-14"
                        />
                    </AuthLayout>
                </React.Suspense>
            </div>
        )

    redirect({ href: '/', locale: params?.locale as string })
}
