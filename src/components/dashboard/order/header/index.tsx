'use client'
import React, { useMemo } from 'react'
import Search from '../search'
import Link from 'next/link' // فرض بر این است که از 'next/link' استفاده می‌کنید
import { usePathname } from 'next/navigation'
import useOrderCount from '@/queries/order/useOrderCount'
import { useParams } from 'next/navigation'
import { cn } from '@/lib/utils'
import Image from '@/components/image'

export default function OrderHeader() {
    const pathname = usePathname()
    const { slug } = useParams()

    const { current, delivered, canceled, returned } = useOrderCount()

    const tabs = useMemo(
        () => [
            {
                name: 'Current Order',
                link: '/dashboard/order/current',
                count: current,
            },
            {
                name: 'Delivered',
                link: '/dashboard/order/delivered',
                count: delivered,
            },
            {
                name: 'Canceled',
                link: '/dashboard/order/canceled',
                count: canceled,
            },
            {
                name: 'Returned',
                link: '/dashboard/order/returned',
                count: returned,
            },
        ],
        [current, delivered, canceled, returned]
    )

    return (
        !pathname.includes(`/dashboard/order/${slug}/details`) && (
            <>
                <div className="flex w-full items-center justify-between">
                    <span className="text-2xl font-semibold text-[#252525]">
                        Order History
                    </span>
                    <Search />
                </div>

                <nav
                    className="mt-6 flex gap-8 border-b border-[#E7E7E7]"
                    aria-label="Order Tabs"
                >
                    {tabs
                        .filter((tab) => tab.count !== 0)
                        .map((tab) => (
                            <Link
                                key={`tab-${tab.name}`}
                                href={tab.link}
                                className={cn(
                                    '-mb-[0.0625rem] flex items-center gap-3 border-b-2 pb-2.5 text-lg font-medium capitalize duration-200',
                                    {
                                        'border-[#4A8CE7] text-[#4A8CE7]':
                                            pathname === tab.link,
                                        'border-transparent text-[#B0B0B0]':
                                            pathname !== tab.link,
                                    }
                                )}
                                aria-current={
                                    pathname === tab.link ? 'page' : undefined
                                }
                            >
                                {tab.name}
                                <div
                                    className={cn(
                                        'flex aspect-square w-5 items-center justify-center rounded-full text-xs',
                                        {
                                            'bg-[#4A8CE7] text-white':
                                                pathname === tab.link,
                                            'bg-[#B0B0B0] text-white':
                                                pathname !== tab.link,
                                        }
                                    )}
                                >
                                    {tab.count}
                                </div>
                            </Link>
                        ))}
                </nav>
            </>
        )
    )
}
