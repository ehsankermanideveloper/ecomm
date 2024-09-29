'use client'

import ButtonModal from '@/components/buttons/modal'
import { NotificationsType } from '@/queries/notifications/useNotifications'
import { format } from 'date-fns'
import { Notification } from 'iconsax-react'
import React from 'react'

export default function NotificationCard(props: NotificationsType) {
    return (
        <>
            <div className="flex flex-col items-start rounded-2xl border bg-white p-4">
                <ButtonModal
                    activeModal="notificationModal"
                    query={`?notificationId=${props?.id}`}
                    className="flex items-center justify-between"
                >
                    <div className="flex items-center gap-4">
                        <Notification variant="Bold" />
                        <span className="text-xl font-semibold">
                            {props?.title}
                        </span>
                        <span className="rounded bg-grayscale-400 px-2 py-1 lowercase">
                            {props?.priority}
                        </span>
                    </div>
                </ButtonModal>

                <ButtonModal
                    activeModal="notificationModal"
                    query={`?notificationId=${props?.id}`}
                    className="mt-3 flex flex-col items-start gap-2"
                >
                    <p className="max-w-md truncate">{props?.content}</p>
                    <p className="lowercase">
                        {format(props?.createdAt, 'dd.MMM.yyyy | hh:mm aa')}
                    </p>
                </ButtonModal>
            </div>
        </>
    )
}
