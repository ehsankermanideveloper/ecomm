'use client'
import ProgressBar from '@/components/progress/bar'
import { ResultOrder } from '@/queries/order/type'
import { format } from 'date-fns'
import { TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React, { useEffect, useState } from 'react'

type Props = { status: ResultOrder['status']; cart: ResultOrder['cart'] }

export default function CardOrderShipping({ status, cart }: Props) {
    const t = useTranslations()
    const [color, setColor] = useState<string>()
    const [statusName, setStatusName] = useState<string>()
    const [nextStep, setNextStep] = useState<string>()
    const [percent, setPercent] = useState<number>(50)

    // PLACED = 1,
    // PAYMENT_FAILED = 2,
    // PROCESSING = 3,
    // IN_PROGRESS = 4,
    // CANCELLED = 5,
    // REJECTED = 6,
    // SHIPPED = 7,
    // DELIVERED = 8,

    const statusMap = {
        1: {
            color: '#3570DB',
            name: t('order-placed'),
            next: t('processing'),
            percent: 15,
        },
        2: { color: '#EF233C', name: 'Payment Failed', next: '', percent: 0 },
        3: {
            color: '#3570DB',
            name: t('processing'),
            next: t('progress-in'),
            percent: 35,
        },

        4: {
            color: '#3570DB',
            name: t('progress-in'),
            next: t('shipping'),
            percent: 50,
        },
        6: { color: '#EF233C', name: t('rejected'), next: '', percent: 100 },
        5: { color: '#EF233C', name: t('canceled'), next: '', percent: 100 },
        7: {
            color: '#3570DB',
            name: t('shipping'),
            next: t('delivered-customer'),
            percent: 75,
        },
        8: {
            color: '#40C792',
            name: t('delivered-customer'),
            next: '',
            percent: 100,
        },
    }

    useEffect(() => {
        const statusInfo = statusMap[status?.type!] || {
            color: '#888888',
            name: t('status-unknown'),
            next: '',
            percent: 0,
        }
        setColor(statusInfo.color)
        setStatusName(statusInfo.name)
        setNextStep(statusInfo.next)
        setPercent(statusInfo.percent)
    }, [status])

    return (
        <div className="mt-5 grid w-full grid-cols-12 items-start justify-between">
            <div className="col-span-12 flex flex-col gap-1 lg:col-span-6">
                <div className="flex flex-row items-center gap-1 font-bold text-[#252525]">
                    <TruckFast size="1.5rem" variant="Outline" />
                    <span>{t('shipping')}: </span>
                    <span className="font-semibold text-[#FF334C]">
                        {cart?.shipmentMethod?.title}
                    </span>
                </div>

                <div className="flex flex-row items-start text-[#888888]">
                    {t('deliver-in')}:
                    {status?.createAt && (
                        <span className="ms-1 text-[#252525]">
                            {format(
                                new Date(status?.createAt),
                                'eeee - dd / MM / yyyy'
                            )}
                        </span>
                    )}
                </div>
            </div>

            <div className="col-span-12 flex w-full flex-col gap-1.5 rounded-md bg-blue-50 p-5 lg:col-span-6 lg:bg-white">
                <div className="flex items-center text-xs font-semibold">
                    <span style={{ color }}>{statusName}</span>
                    {nextStep && (
                        <>
                            <span className="ms-auto text-[#888]">
                                {t('step-next')}:
                            </span>
                            <span className="ms-1 text-[#070707]">
                                {nextStep}
                            </span>
                        </>
                    )}
                </div>

                {/* <Progress value={33} /> */}

                <ProgressBar
                    width="100%"
                    height={8}
                    color={color}
                    percent={percent}
                />
            </div>
        </div>
    )
}
