import React from 'react'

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
