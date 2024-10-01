'use client'

import useMutationNotificationsToRead from '@/queries/notifications/useMutationNotificationsToRead'
import { useQueryClient } from '@tanstack/react-query'
import { CalendarAdd, Eye, More } from 'iconsax-react'
import { useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    id: string
    status: 'READ' | 'UNREAD'
}

export default function NotificationOptionButton({ id, status }: Props) {
    const queryClient = useQueryClient()
    const [isOpen, setIsOpen] = useState(false)
    const refContainer = useRef(null)

    const { mutateAsync } = useMutationNotificationsToRead({
        inAppIds: [id],
    })

    const handleMarkAsRead = () => {
        mutateAsync().then((res) => {
            if (res?.success) {
                queryClient.refetchQueries({ queryKey: ['userData'] })
                queryClient.refetchQueries({ queryKey: ['notifications'] })
                setIsOpen(false)
            } else {
                toast.error('Your request failed.')
            }
        })
    }

    useOnClickOutside(refContainer, () => setIsOpen(false))

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(true)}>
                <More size={24} color="#000" variant="Linear" />
            </button>

            {isOpen && (
                <div
                    ref={refContainer}
                    className="absolute end-full top-full flex w-40 flex-col gap-3 rounded-2xl bg-base-white p-4"
                    style={{ boxShadow: '0px 0px 40px 0px #45474533' }}
                >
                    {status === 'UNREAD' && (
                        <button
                            className="flex items-center gap-1 text-sm text-base-black"
                            onClick={handleMarkAsRead}
                        >
                            <Eye size={16} />
                            Mark as Read
                        </button>
                    )}

                    <button className="flex items-center gap-1 text-sm text-base-black">
                        <CalendarAdd size={16} />
                        Set a Reminder
                    </button>
                </div>
            )}
        </div>
    )
}
