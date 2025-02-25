import React from 'react'



export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['address'],
    }
}

export default function AddressesPage() {
    const Addresses = React.lazy(
        () => import('@/components/dashboard/addresses')
    )

    return (
        <div className="flex h-full flex-col rounded-2xl bg-white px-6 py-7">
            <React.Suspense fallback={<div>Loading...</div>}>
                <Addresses />
            </React.Suspense>
        </div>
    )
}
