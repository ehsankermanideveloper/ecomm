import SkeletonProductList from '@/components/productList/SkeletonProductList'
import dynamic from 'next/dynamic'

import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['wishlist'],
    }
}

export default function DashboardLists() {
    const Wishlist = dynamic(() => import('@/components/dashboard/wishlist'), {
        ssr: false,
    })
    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <Wishlist />
        </React.Suspense>
    )
}
