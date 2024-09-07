'use client'
import ProgressBar from '@/components/progress/bar'
import { format } from 'date-fns'
import { TruckFast } from 'iconsax-react'
import React, { useEffect, useState } from 'react'

type Props = { date: string; status: number }

export default function CardOrderShipping({ date, status }: Props) {
    const timeStamp = date ? Number(date) : 0
    const [color, setColor] = useState<string>()
    const [statusName, setStatusName] = useState<string>()
    const [nextStep, setNextStep] = useState<string>()
    const [percent, setPercent] = useState<number>(50)

    const statusMap = {
        4: {
            color: '#3570DB',
            name: 'Leaving center',
            next: 'received by customer',
            percent: 50,
        },
        3: {
            color: '#3570DB',
            name: 'Leaving center',
            next: 'received by customer',
            percent: 50,
        },
        7: {
            color: '#3570DB',
            name: 'Leaving center',
            next: 'received by customer',
            percent: 50,
        },
        8: {
            color: '#40C792',
            name: 'Delivered to Customer',
            next: '',
            percent: 100,
        },
        5: { color: '#EF233C', name: 'Canceled', next: '', percent: 100 },
    }

    useEffect(() => {
        const statusInfo = statusMap[status] || {
            color: '#888888',
            name: 'Unknown Status',
            next: '',
            percent: 0,
        }
        setColor(statusInfo.color)
        setStatusName(statusInfo.name)
        setNextStep(statusInfo.next)
        setPercent(statusInfo.percent)
    }, [status])

    return (
        <div className="mt-5 flex items-end justify-between">
            <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1 font-bold text-[#252525]">
                    <TruckFast size="1.5rem" variant="Outline" />
                    <span>Shipping: </span>
                    <span className="font-semibold text-[#FF334C]">
                        Normal Shipping
                    </span>
                </div>

                <div className="text-[#888888]">
                    Deliver in:
                    <span className="ms-1 text-[#252525]">
                        {format(new Date(timeStamp), 'eeee - dd / MM / yyyy')}
                    </span>
                </div>
            </div>

            <div className="flex flex-col gap-1.5">
                <div className="flex items-center text-xs font-semibold">
                    <span style={{ color }}>{statusName}</span>
                    {nextStep && (
                        <>
                            <span className="ms-auto text-[#888]">
                                Next Step:
                            </span>
                            <span className="ms-1 text-[#070707]">
                                {nextStep}
                            </span>
                        </>
                    )}
                </div>
                <ProgressBar
                    width={379}
                    height={8}
                    color={color}
                    percent={percent}
                />
            </div>
        </div>
    )
}
