'use client'
import { cn } from '@/lib/utils'

import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import { SearchNormal1, CloseCircle } from 'iconsax-react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useMemo } from 'react'

interface OrdersPageHeaderProps {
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

export default function OrdersPageHeader({
    searchValue,
    onSearchChange,
    clearSearch,
}: OrdersPageHeaderProps) {
    const { locale, type } = useParams()
    const t = useTranslations()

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
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-3">
                    <h3 className="text-lg font-bold text-grayscale-950">
                        {t('order-history')}
                    </h3>
                    <span className="text-sm text-grayscale-700">
                        {t('order-history-description')}
                    </span>
                </div>
                <div className="my-auto flex h-8 w-full max-w-[300px] flex-row items-center justify-start gap-2 rounded-[0.5rem] bg-grayscale-50 px-3 py-2">
                    <SearchNormal1
                        className="font-semibold text-grayscale-500"
                        size={18}
                    />
                    <input
                        className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none"
                        placeholder={t('order-search-placeholder')}
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                    {searchValue && (
                        <button
                            onClick={clearSearch}
                            className="flex-shrink-0 text-grayscale-500 hover:text-grayscale-700"
                        >
                            <CloseCircle size={16} />
                        </button>
                    )}
                </div>
            </div>
            <nav className="mt-6 flex w-full gap-8 overflow-x-auto overflow-y-hidden border-b border-[#E7E7E7]">
                {sortedTabs.map((tab) => (
                    <Link
                        key={`tab-${tab.type}`}
                        href={`/${locale}/dashboard/order/${String(tab.type)}`}
                        className={cn(
                            'lg:text-md -mb-[0.0625rem] flex items-center gap-3 text-nowrap border-b-2 border-transparent pb-2.5 text-xs font-medium capitalize text-[#B0B0B0] duration-200',

                            type === String(tab.type) &&
                                'border-[#4A8CE7] text-[#4A8CE7]'
                        )}
                    >
                        {tab.title}
                        <div
                            className={cn(
                                'flex aspect-square w-5 items-center justify-center rounded-full bg-[#B0B0B0] text-xs text-white',

                                type === String(tab.type) &&
                                    'bg-[#4A8CE7] text-white'
                            )}
                        >
                            <span className="h-3">{tab.count}</span>
                        </div>
                    </Link>
                ))}
            </nav>
        </div>
    )
}
