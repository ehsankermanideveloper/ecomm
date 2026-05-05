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
import LayoutMobile from '../mobileLayout'
import { useTranslations } from 'next-intl'
import Loading from '../loading'

export default function Notifications() {
    const t = useTranslations()
    const { data, isPending } = useNotifications()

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

    if (isPending)
        return (
            <LayoutMobile
                title={t('notifications')}
                backUrl="/dashboard/overview"
                className="bg-white !px-4 !py-2"
            >
                <div className="flex h-full min-h-96 items-center justify-center">
                    <Loading type="circle" className="h-12 w-12" />
                </div>
            </LayoutMobile>
        )

    return (
        <LayoutMobile title={t('notifications')} backUrl="/dashboard/overview">
            {data?.result?.notifications?.length ? (
                <div className="grid">
                    <div className="flex items-center gap-5 overflow-x-auto overflow-y-hidden border-b-2 border-grayscale-200">
                        <NotificationMenu
                            type="all"
                            count={String(totalCount ?? 0)}
                            onClick={() => setDataType('all')}
                            active={dataType}
                            label={t('all')}
                        />
                        {menuData?.map((item) => (
                            <NotificationMenu
                                key={item.type}
                                {...item}
                                onClick={() => setDataType(item.type)}
                                active={dataType}
                                label={item.label}
                            />
                        ))}
                    </div>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
                        {filterData?.map((item) => (
                            <NotificationCard key={item?.id} {...item} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex h-full items-center justify-center text-[2.2vw] lg:text-[1.5vw]">
                    <img
                        src="/images/dashboard/empty-error.svg"
                        className="w-[15em]"
                        alt=""
                    />
                </div>
            )}

            <Modal
                modalName="notificationModal"
                component={<NotificationModal />}
            />
        </LayoutMobile>
    )
}
