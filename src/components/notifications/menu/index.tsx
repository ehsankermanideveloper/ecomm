'use client'

import { NotificationsMenuType } from '@/queries/notifications/useNotifications'

type Props = { onClick?: () => void; active: string } & NotificationsMenuType
export default function NotificationMenu({
    count,
    type,
    onClick,
    active,
}: Props) {
    return (
        <button
            className={`flex items-center gap-1 ${
                active === type ? 'border-b border-black' : ''
            }`}
            aria-label={`${type} notifications, ${count} new`}
            onClick={onClick}
        >
            <span className={`capitalize`}>{type}</span>
            <span className="flex aspect-square w-4 items-center justify-center rounded-full bg-primary-600 text-xs text-white">
                {count}
            </span>
        </button>
    )
}
