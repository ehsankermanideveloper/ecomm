import SkeletonProductList from '@/components/productList/SkeletonProductList'
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['notifications'],
    }
}

export default function NotificationPage() {
    const Notifications = React.lazy(() => import('@/components/notifications'))

    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <Notifications />
        </React.Suspense>
    )
}
