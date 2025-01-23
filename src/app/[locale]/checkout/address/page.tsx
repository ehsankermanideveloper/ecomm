import React from 'react'

export default function Address() {
    const AddressPage = React.lazy(
        () => import('@/components/checkout/address')
    )
    const AuthLayout = React.lazy(() => import('@/layout/AuthLayout'))
    return (
        <React.Suspense fallback={'Loading...'}>
            <AuthLayout>
                <AddressPage />
            </AuthLayout>
        </React.Suspense>
    )
}
