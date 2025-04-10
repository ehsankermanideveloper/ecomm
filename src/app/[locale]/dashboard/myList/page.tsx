'use client'
import dynamic from 'next/dynamic'

export default function DashboardLists() {
    const Wishlist = dynamic(() => import('@/components/dashboard/wishlist'), {
        ssr: false,
    })
    return <Wishlist />
}
