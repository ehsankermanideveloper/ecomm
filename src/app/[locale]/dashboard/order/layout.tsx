import { Children } from '@/_types'
import React from 'react'

export default function OrderLayout({ children }: Children) {
    const OrderHeader = React.lazy(
        () => import('@/components/dashboard/order/header')
    )
    return (
        <div className="flex h-full flex-col rounded-2xl bg-white px-6 py-7 pb-28 lg:py-7">
            <React.Suspense>
                <OrderHeader />
            </React.Suspense>
            {children}
        </div>
    )
}
