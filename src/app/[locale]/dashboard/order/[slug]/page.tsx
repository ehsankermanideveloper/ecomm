'use client'

import SkeletonProductList from '@/components/productList/SkeletonProductList'
import React from 'react'

export default function OrderSlug() {
    const Orders = React.lazy(() => import('./_Orders'))

    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <Orders />
        </React.Suspense>
    )
}
