import React from 'react'

export default function NotificationPage() {
    const HeaderMobile = React.lazy(
        () => import('@/components/mobileLayout/headerMobile')
    )

    const Notifications = React.lazy(() => import('@/components/notifications'))

    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <HeaderMobile
                title="Support & Messages"
                className="px-5 lg:hidden"
                backLink="/dashboard"
            />
            <div className="h-full rounded-2xl bg-white p-6">
                <Notifications />
            </div>
        </React.Suspense>
    )
}
