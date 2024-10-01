'use client'

import useUrl from '@/hooks/useUrl'
import useMutationNotificationsToRead from '@/queries/notifications/useMutationNotificationsToRead'
import useNotificationId from '@/queries/notifications/useNotificationId'
import { useQueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { Loader } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'

export default function NotificationModal() {
    const searchParam = useSearchParams()
    const id = searchParam.get('notificationId')
    const status = searchParam.get('status')
    const queryClient = useQueryClient()

    const { mutateAsync, isPending } = useMutationNotificationsToRead({
        inAppIds: [id],
    })

    const { data } = useNotificationId({ id })

    const title = data?.result?.title
    const content = data?.result?.content
    const date = data?.result?.createdAt

    const url = useUrl()

    const handleClose = () => {
        if (typeof window !== undefined) window.history.pushState(null, '', url)
    }

    const handleConfirm = () => {
        mutateAsync().then((res) => {
            if (res?.success) {
                queryClient.refetchQueries({ queryKey: ['userData'] })
                queryClient.refetchQueries({ queryKey: ['notifications'] })
                setTimeout(() => {
                    handleClose()
                }, 200)
            } else {
                toast.error('Your request failed.')
            }
        })
    }

    return (
        <div className="flex max-w-md flex-col gap-3 p-6">
            <p className="text-lg font-bold">{title}</p>
            <div dangerouslySetInnerHTML={{ __html: content }} />

            {date && (
                <p className="text-sm">
                    {format(date, 'dd/MMM/yyyy | hh:mm aaa')}
                </p>
            )}

            <div className="mt-3 flex gap-4">
                <button
                    className="flex flex-1 items-center justify-center rounded-md border border-grayscale-950 py-1 text-grayscale-950"
                    onClick={handleClose}
                >
                    Cancel
                </button>
                {status === 'UNREAD' && (
                    <button
                        className="flex flex-1 items-center justify-center rounded-md border border-primary-600 bg-primary-600 py-1 text-white"
                        onClick={handleConfirm}
                    >
                        {isPending ? <Loader /> : 'Confirm'}
                    </button>
                )}
            </div>
        </div>
    )
}
