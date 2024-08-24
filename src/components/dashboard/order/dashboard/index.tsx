'use client'
import { Link } from '@/navigation'
import { BoxTick, Convert3DCube, TruckRemove } from 'iconsax-react'
import React, { Fragment } from 'react'

const orderData = [
    {
        icon: <Convert3DCube size={48} variant="Outline" />,
        count: '03',
        name: 'in Progress',
        color: '#417FE6',
    },
    {
        icon: <BoxTick size={48} variant="Outline" />,
        count: '15',
        name: 'delivered',
        color: '#7CCE56',
    },
    {
        icon: <TruckRemove size={48} variant="Outline" />,
        count: '10',
        name: 'canceled',
        color: '#FF4747',
    },
]

export default function OrderDashboard() {
    return (
        <div className="rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold text-[#252525] underline underline-offset-8">
                    My Order
                </p>

                <Link
                    href={'/dashboard/order'}
                    className="font-semibold text-[#4A8CE7] underline underline-offset-2"
                >
                    Show all
                </Link>
            </div>

            <div className="mt-6 flex justify-between">
                {orderData?.map(({ count, icon, name, color }, index) => (
                    <Fragment key={name}>
                        <div className={`flex items-center gap-3`}>
                            <div
                                className="flex aspect-square w-20 items-center justify-center rounded-2xl text-white"
                                style={{
                                    backgroundColor: color,
                                    boxShadow: `0px 4px 24px 0px ${color}40`,
                                }}
                            >
                                {icon}
                            </div>

                            <div className="flex flex-col gap-1">
                                <p className="text-2xl font-semibold text-[#252525]">
                                    {count} Orders
                                </p>

                                <p className="font-medium text-[#888]">
                                    Orders {name}
                                </p>
                            </div>
                        </div>

                        <div
                            className={`h-20 w-0.5 ${index === 2 ? '' : 'bg-[#E7E7E7]'}`}
                        />
                    </Fragment>
                ))}
            </div>
        </div>
    )
}
