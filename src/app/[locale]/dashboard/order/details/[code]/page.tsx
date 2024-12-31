import React from 'react'

export default function Details() {
    const OrderDetails = React.lazy(
        () => import('@/components/dashboard/order/details')
    )
    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <OrderDetails />
        </React.Suspense>
    )
}
