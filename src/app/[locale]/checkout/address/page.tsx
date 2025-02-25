import React from 'react'


export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['delivery-shipping'],
    }
}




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
