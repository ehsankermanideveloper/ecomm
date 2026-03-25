'use client'
import DashboardMobileHeader from '@/components/headers/DashboardMobileHeader'
import { cn } from '@/lib/utils'

import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useMemo } from 'react'

interface MobileOrderHeaderProps {
    searchValue: string
    onSearchChange: (value: string) => void
    clearSearch: () => void
}

// Define the order of tabs
const TAB_ORDER: OrderTabEnum[] = [
    OrderTabEnum.PENDING,
    OrderTabEnum.PAYMENT_PENDING,
    OrderTabEnum.DELIVERED,
    OrderTabEnum.CANCELLED,
    OrderTabEnum.RETURNED,
]

/**
 * Order mobile header composed from the shared dashboard mobile header
 */
export default function MobileOrderHeader({
    searchValue,
    onSearchChange,
    clearSearch,
}: MobileOrderHeaderProps) {
    const { locale, type } = useParams()
    const { orderCounts } = useOrderList()

    // Sort tabs by predefined order, use title from API
    const sortedTabs = useMemo(() => {
        if (!orderCounts?.data?.result) return []

        const tabMap = new Map(
            orderCounts.data.result.map((tab) => [tab.type, tab])
        )

        return TAB_ORDER.map((tabType) => {
            const tab = tabMap.get(tabType)
            return {
                type: tabType,
                count: tab?.count || '0',
                title: tab?.title || '',
            }
        })
    }, [orderCounts?.data?.result])

    return (
        <div className="flex flex-col">
            <DashboardMobileHeader
                searchValue={searchValue}
                onSearchChange={onSearchChange}
                clearSearch={clearSearch}
            />
            <nav className="scrollbar-hide mt-4 flex w-full gap-6 overflow-x-auto overflow-y-hidden whitespace-nowrap border-b border-[#E7E7E7]">
                {sortedTabs.map((tab) => (
                    <Link
                        key={`tab-${tab.type}`}
                        href={`/${locale}/dashboard/order/${String(tab.type)}`}
                        className={cn(
                            '-mb-[0.0625rem] flex flex-shrink-0 items-center gap-2 border-b-2 border-transparent pb-2 text-xs font-medium capitalize text-[#B0B0B0] duration-200',

                            type === String(tab.type) &&
                                'border-[#4A8CE7] text-[#4A8CE7]'
                        )}
                    >
                        {tab.title}
                        <div
                            className={cn(
                                'flex aspect-square w-4 items-center justify-center rounded-full bg-[#B0B0B0] text-[10px] text-white',

                                type === String(tab.type) &&
                                    'bg-[#4A8CE7] text-white'
                            )}
                        >
                            <span>{tab.count}</span>
                        </div>
                    </Link>
                ))}
            </nav>
        </div>
    )
}
