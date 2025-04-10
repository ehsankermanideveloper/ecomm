'use client'
import dynamic from 'next/dynamic'

export default function AddressesPage() {
    const Addresses = dynamic(
        () => import('@/components/dashboard/addresses'),
        {
            ssr: false,
        }
    )

    return <Addresses />
}
