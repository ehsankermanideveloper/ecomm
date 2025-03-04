import SkeletonProductList from '@/components/productList/SkeletonProductList'
import React from 'react'



export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['write-review'],
    }
}

export default function page() {
    const ReviewPage = React.lazy(
        () => import('@/components/dashboard/reviews')
    )
    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <ReviewPage />
        </React.Suspense>
    )
}
