'use client'
import React from 'react'
import Search from '../search'
import { Link, usePathname } from '@/navigation'

const tabs = [
    {
        name: 'current order',
        link: '/dashboard/order/current',
    },
    {
        name: 'delivered',
        link: '/dashboard/order/delivered',
    },
    {
        name: 'canceled',
        link: '/dashboard/order/canceled',
    },
    {
        name: 'returned',
        link: '/dashboard/order/returned',
    },
]

export default function OrderHeader() {
    const pathname = usePathname()

    return (
        !pathname.includes('/dashboard/order/details') && (
            <>
                <div className="flex w-full items-center justify-between">
                    <span className="text-2xl font-semibold text-[#252525]">
                        Order History
                    </span>
                    <Search />
                </div>

                <div className="mt-6 flex gap-8 border-b border-[#E7E7E7]">
                    {tabs?.map((tab) => (
                        <Link
                            key={`tab-${tab?.name}`}
                            href={tab?.link}
                            type="button"
                            className={`-mb-[1px] border-b-2 pb-2.5 text-lg font-medium capitalize duration-200 ${pathname === tab?.link ? 'border-[#4A8CE7] text-[#4A8CE7]' : 'border-transparent text-[#B0B0B0]'}`}
                        >
                            {tab?.name}
                        </Link>
                    ))}
                </div>
            </>
        )
    )
}
