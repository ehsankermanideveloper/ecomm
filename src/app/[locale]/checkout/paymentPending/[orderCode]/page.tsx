'use client'
import { useParams } from 'next/navigation'

import PaymentPending from '@/components/checkout/paymentPending'
import { SkeletonCard } from '@/components/loading/skeleton'
import AuthLayout from '@/layout/AuthLayout'
import Header from '@/components/headers/header'
import { Suspense } from 'react'

export default function page() {
    const { orderCode } = useParams()
    return (
        <div className="bg-grayscale-50">
            <Suspense fallback={<SkeletonCard />}>
                <AuthLayout>
                    <Header mobile mobileMenu />
                    <PaymentPending orderCode={orderCode as string} />
                </AuthLayout>
            </Suspense>
        </div>
    )
}
