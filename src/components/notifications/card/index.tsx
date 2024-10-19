'use client'

import { NotificationsType } from '@/queries/notifications/useNotifications'
import { format } from 'date-fns'
import { Notification } from 'iconsax-react'
import NotificationOptionButton from '../optionButton'
import React from 'react'
import ButtonModal from '@/components/buttons/modal'
import { useQueryClient } from '@tanstack/react-query'
import useMutationNotificationsToRead from '@/queries/notifications/useMutationNotificationsToRead'
import { toast } from 'react-toastify'

export default function NotificationCard(props: NotificationsType) {
    const queryClient = useQueryClient()

    const { mutateAsync } = useMutationNotificationsToRead({
        inAppIds: [props?.id],
    })

    const handleClick = () => {
        mutateAsync().then((res) => {
            if (res?.success) {
                queryClient.refetchQueries({ queryKey: ['userData'] })
                queryClient.refetchQueries({ queryKey: ['notifications'] })
            } else {
                toast.error(res?.snackbar?.message)
            }
        })
    }
    return (
        <>
            <div
                className="relative flex flex-col items-start rounded-2xl bg-white p-4"
                style={{ boxShadow: '0px 4px 16px 0px #00000014' }}
            >
                <div className="flex w-full items-center justify-between">
                    <div onClick={handleClick}>
                        <ButtonModal
                            activeModal="notificationModal"
                            query={`?notificationId=${props?.id}`}
                            className="flex items-center gap-2.5"
                        >
                            <span className="text-primary-600">
                                <Notification
                                    variant={
                                        props?.status === 'UNREAD'
                                            ? 'Bold'
                                            : 'Outline'
                                    }
                                />
                            </span>
                            <span className="text-lg font-semibold text-grayscale-950">
                                {props?.title}
                            </span>
                            <span
                                className={`rounded border bg-grayscale-400 px-2 py-1 lowercase`}
                            >
                                {props?.priority}
                            </span>
                        </ButtonModal>
                    </div>

                    <NotificationOptionButton
                        id={props?.id}
                        status={props?.status}
                    />
                </div>

                <ButtonModal
                    activeModal="notificationModal"
                    query={`?notificationId=${props?.id}`}
                    className="mt-3 flex flex-col items-start gap-2"
                >
                    <p className="max-w-xs truncate text-sm text-grayscale-950 lg:max-w-lg">
                        {props?.content}
                    </p>
                    <p className="text-sm text-grayscale-600">
                        {format(props?.createdAt, 'dd/MMM/yyyy | hh:mm aaa')}
                    </p>
                </ButtonModal>
            </div>
        </>
    )
}
