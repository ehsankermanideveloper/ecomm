'use client'
import { useParams } from 'next/navigation'

import PaymentPending from '@/components/checkout/paymentPending'
import Header from '@/components/headers/header'
import { SkeletonCard } from '@/components/loading/skeleton'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function page() {
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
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
