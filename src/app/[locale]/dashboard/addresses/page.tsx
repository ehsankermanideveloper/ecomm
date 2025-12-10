'use client'
import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function AddressesPage() {
    const Addresses = dynamic(
        () => import('@/components/dashboard/addresses'),
        {
            ssr: false,
        }
    )

    return (
        <Suspense>
            <Addresses />
        </Suspense>
    )
}
