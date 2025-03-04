
import SkeletonProductList from '@/components/productList/SkeletonProductList'
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../messages/${params.locale}.json`)

    return {
        title: t['dashboard'],
    }
}


export default function Dashboard() {
    const DashboardPage = React.lazy(() => import('@/components/dashboard'))

    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <DashboardPage />
        </React.Suspense>
    )
}
