'use client'

import useMutationNotificationsToUnread from '@/queries/notifications/useMutationNotificationsToUnread'
import { useQueryClient } from '@tanstack/react-query'
import { EyeSlash, I3DRotate, More } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { useOnClickOutside } from 'usehooks-ts'

type Props = {
    id: string
    status: 'READ' | 'UNREAD'
}

export default function NotificationOptionButton({ id, status }: Props) {
    const t = useTranslations()
    const queryClient = useQueryClient()
    const [isOpen, setIsOpen] = useState(false)
    const refContainer = useRef(null)

    const { mutateAsync, isPending } = useMutationNotificationsToUnread({
        inAppIds: [id],
    })

    const handleMarkAsUnread = () => {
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
        status !== 'UNREAD' && (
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
                        {isPending ? (
                            <div className="text-primary-600">
                                <I3DRotate size="20" className="animate-spin" />
                            </div>
                        ) : (
                            <button
                                className="flex gap-1"
                                onClick={handleMarkAsUnread}
                            >
                                <EyeSlash size={20} />
                                <span className="text-start text-xs text-grayscale-950">
                                    {t('mark-unread')}
                                </span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        )
    )
}
