'use client'
import React from 'react'

export default function Details() {
    const OrderDetails = React.lazy(
        () => import('@/components/dashboard/order/details')
    )

    return (
        <React.Suspense>
            <OrderDetails />
        </React.Suspense>
    )
}
