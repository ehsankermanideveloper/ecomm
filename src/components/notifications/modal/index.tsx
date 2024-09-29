'use client'

import useNotificationId from '@/queries/notifications/useNotificationId'
import { format } from 'date-fns'
import { useSearchParams } from 'next/navigation'

export default function NotificationModal() {
    const searchParam = useSearchParams()
    const id = searchParam.get('notificationId')

    const { data } = useNotificationId({ id })

    const title = data?.result?.title
    const content = data?.result?.content
    const date = data?.result?.createdAt

    return (
        <div className="flex w-[30rem] flex-col gap-3 pt-4">
            <p className="font-bold">{title}</p>
            <div dangerouslySetInnerHTML={{ __html: content }} />

            {date && (
                <p className="text-sm">
                    {format(date, 'dd.MMM.yyyy | hh:mm aa')}
                </p>
            )}
        </div>
    )
}
