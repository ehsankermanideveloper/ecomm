'use client'

import { NotificationsMenuType } from '@/queries/notifications/useNotifications'

type Props = { onClick?: () => void; active: string } & NotificationsMenuType
export default function NotificationMenu({
    count,
    type,
    onClick,
    active,
    label,
}: Props) {
    return (
        <button
            className={`-mb-0.5 flex items-center gap-2 px-2 pb-2.5 ${
                active === type
                    ? 'border-b-2 border-primary-600 text-base-black'
                    : 'text-grayscale-500'
            }`}
            aria-label={`${type} notifications, ${count} new`}
            onClick={onClick}
        >
            <span className={`capitalize`}>{label}</span>

            <span className="flex min-w-5 items-center justify-center rounded-full bg-primary-600 px-1.5 py-0.5 text-xs text-white">
                {count}
            </span>
        </button>
    )
}
