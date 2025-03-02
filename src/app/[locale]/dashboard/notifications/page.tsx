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
        <React.Suspense fallback={<div>Loading...</div>}>
            <Notifications />
        </React.Suspense>
    )
}
