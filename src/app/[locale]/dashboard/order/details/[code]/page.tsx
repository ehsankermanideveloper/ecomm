import SkeletonProductList from '@/components/productList/SkeletonProductList';
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string; code: string }
}) {
    const t = await import(
        `../../../../../../../messages/${params.locale}.json`
    )

    return {
        title: `${t['order']}:${params.code}`,
    }
}

export default function Details() {
    const OrderDetails = React.lazy(
        () => import('@/components/dashboard/order/details')
    )
    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <OrderDetails />
        </React.Suspense>
    )
}
