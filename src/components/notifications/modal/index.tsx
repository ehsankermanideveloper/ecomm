'use client'

import ShowDateAndTime from '@/components/ShowDateAndTime'
import useUrl from '@/hooks/useUrl'
import { withRouteLoadingSuppressed } from '@/lib/routeTransitionLoadingGuard'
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

    const url = useUrl()

    const handleClose = () => {
        if (typeof window !== 'undefined') {
            withRouteLoadingSuppressed(() => {
                window.history.pushState(null, '', url)
            })
        }
    }

    return (
        <div className="flex max-w-md flex-col gap-3 p-6">
            <p className="text-lg font-bold">{title}</p>
            {content && <div dangerouslySetInnerHTML={{ __html: content }} />}

            {date && (
                <ShowDateAndTime
                    className="text-sm"
                    showDate
                    showTime
                    date={date}
                />
            )}

            <div className="mt-3 flex gap-4">
                <button
                    className="flex flex-1 items-center justify-center rounded-md border border-primary-600 bg-primary-600 py-1 text-white"
                    onClick={handleClose}
                >
                    Ok
                </button>
            </div>
        </div>
    )
}
