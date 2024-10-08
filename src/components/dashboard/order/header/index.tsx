'use client'
import React from 'react'
import Search from '../search'
import { Link, usePathname } from '@/navigation'
import useOrderCount from '@/queries/order/useOrderCount'
import { useParams } from 'next/navigation'

export default function OrderHeader() {
    const pathname = usePathname()
    const { slug } = useParams()

    const { current, delivered, canceled, returned } = useOrderCount()

    const tabs = [
        {
            name: 'current order',
            link: '/dashboard/order/current',
            count: current,
        },
        {
            name: 'delivered',
            link: '/dashboard/order/delivered',
            count: delivered,
        },
        {
            name: 'canceled',
            link: '/dashboard/order/canceled',
            count: canceled,
        },
        {
            name: 'returned',
            link: '/dashboard/order/returned',
            count: returned,
        },
    ]

    return (
        !pathname.includes(`/dashboard/order/${slug}/details`) && (
            <>
                <div className="flex w-full items-center justify-between">
                    <span className="text-2xl font-semibold text-[#252525]">
                        Order History
                    </span>
                    <Search />
                </div>

                <div className="mt-6 flex gap-8 border-b border-[#E7E7E7]">
                    {tabs?.map(
                        (tab) =>
                            tab.count !== 0 && (
                                <Link
                                    key={`tab-${tab?.name}`}
                                    href={tab?.link}
                                    type="button"
                                    className={`-mb-[0.0625rem] flex items-center gap-3 border-b-2 pb-2.5 text-lg font-medium capitalize duration-200 ${pathname === tab?.link ? 'border-[#4A8CE7] text-[#4A8CE7]' : 'border-transparent text-[#B0B0B0]'}`}
                                >
                                    {tab?.name}
                                    <div
                                        className={`flex aspect-square w-5 items-center justify-center rounded-full text-xs ${pathname === tab?.link ? 'bg-[#4A8CE7] text-white' : 'bg-[#B0B0B0] text-white'}`}
                                    >
                                        {tab.count}
                                    </div>
                                </Link>
                            )
                    )}
                </div>
                {current === 0 ||
                    returned === 0 ||
                    canceled === 0 ||
                    (delivered == 0 && (
                        <div className="flex flex-1 items-center justify-center lg:px-64">
                            <img
                                src="/images/dashboard/placeholder-order.svg"
                                className="w-full"
                            />
                        </div>
                    ))}
            </>
        )
    )
}
