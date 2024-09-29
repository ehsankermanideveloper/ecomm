'use client'
import React from 'react'
import useNotifications, {
    NotificationsType,
} from '@/queries/notifications/useNotifications'
import NotificationCard from './card'
import NotificationMenu from './menu'
import { useEffect, useMemo, useState } from 'react'
import Modal from '../modals/modal'
import NotificationModal from './modal'

export default function Notifications() {
    const { data } = useNotifications()

    const menuData = data?.result?.types
    const notificationData = data?.result?.notifications

    const [dataType, setDataType] = useState('all')
    const [filterData, setFilterData] = useState<NotificationsType[]>()

    const totalCount = useMemo(
        () =>
            menuData?.length &&
            menuData
                ?.map((item) => Number(item.count))
                .reduce((prev, next) => prev + next),
        [menuData]
    )

    useEffect(() => {
        if (notificationData) {
            setFilterData(
                dataType === 'all'
                    ? notificationData
                    : notificationData?.filter((f) => f.type === dataType)
            )
        }
    }, [notificationData, dataType])

    return (
        <>
            <div className="flex items-center gap-5 rounded-2xl bg-white px-5 py-3">
                <NotificationMenu
                    type="all"
                    count={String(totalCount ?? 0)}
                    onClick={() => setDataType('all')}
                    active={dataType}
                />
                {menuData?.map((item) => (
                    <NotificationMenu
                        key={item.type}
                        {...item}
                        onClick={() => setDataType(item.type)}
                        active={dataType}
                    />
                ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
                {filterData?.map((item) => (
                    <NotificationCard key={item?.id} {...item} />
                ))}
            </div>

            <Modal
                modalName="notificationModal"
                component={<NotificationModal />}
            />
        </>
    )
}
