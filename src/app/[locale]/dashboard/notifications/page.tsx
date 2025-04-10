'use client'
import dynamic from 'next/dynamic'

export default function NotificationPage() {
    const Notifications = dynamic(() => import('@/components/notifications'), {
        ssr: false,
    })

    return <Notifications />
}
