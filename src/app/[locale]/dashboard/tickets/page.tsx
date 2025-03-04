
import SkeletonProductList from '@/components/productList/SkeletonProductList'
import React from 'react'


export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['tickets'],
    }
}

export default function Tickets() {
    const UserTicketsList = React.lazy(
        () => import('@/components/ticketing/userTicketList')
    )
    return (
        <React.Suspense fallback={<SkeletonProductList/>}>
            <UserTicketsList />
        </React.Suspense>
    )
}
