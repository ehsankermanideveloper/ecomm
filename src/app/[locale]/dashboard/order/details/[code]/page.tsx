'use client'
import dynamic from 'next/dynamic'

export default function Details() {
    const OrderDetails = dynamic(
        () => import('@/components/dashboard/order/details'),
        {
            ssr: false,
        }
    )
    return <OrderDetails />
    
}
