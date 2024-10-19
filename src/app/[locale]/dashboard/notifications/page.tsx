import HeaderMobile from '@/components/mobileLayout/headerMobile'
import Notifications from '@/components/notifications'
import React from 'react'

export default function NotificationPage() {
    return (
        <>
            <HeaderMobile
                title="Support & Messages"
                className="px-5 lg:hidden"
                backLink="/dashboard"
            />
            <div className="h-full rounded-2xl bg-white p-6">
                <Notifications />
            </div>
        </>
    )
}
