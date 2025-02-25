import React from 'react'


export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['profile-info'],
    }
}

export default function Page() {
    const CustomerProfile = React.lazy(
        () => import('@/components/dashboard/CustomerProfile')
    )

    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <CustomerProfile />
        </React.Suspense>
    )
}
