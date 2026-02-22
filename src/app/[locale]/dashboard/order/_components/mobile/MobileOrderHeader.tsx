'use client'
import { cn } from '@/lib/utils'

import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import {
    ArrowRight,
    ArrowRight2,
    SearchNormal1,
    CloseCircle,
} from 'iconsax-react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useState, useMemo } from 'react'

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
 * MobileOrderHeader component - Mobile-specific header for order list
 * Features: ArrowRight icon, header text, and search icon
 */
export default function MobileOrderHeader({
    searchValue,
    onSearchChange,
    clearSearch,
}: MobileOrderHeaderProps) {
    const { locale, type } = useParams()
    const router = useRouter()
    const t = useTranslations()
    const [showSearch, setShowSearch] = useState(false)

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

    const handleBack = () => {
        router.back()
    }

    const toggleSearch = () => {
        setShowSearch(!showSearch)
        if (showSearch) {
            clearSearch()
        }
    }

    return (
        <div className="flex flex-col">
            {/* Mobile header with ArrowRight, text, and search icon */}
            <div className="flex items-center">
                <div className="flex w-full items-center justify-between gap-2">
                    <button
                        onClick={handleBack}
                        aria-label="Go back"
                        type="button"
                    >
                        <ArrowRight className="text-grayscale-950" size={20} />
                    </button>
                    {showSearch ? (
                        <div className="flex flex-1 items-center gap-2 rounded-[0.5rem] bg-grayscale-50 px-3 py-1.5">
                            <SearchNormal1
                                className="text-grayscale-500"
                                size={16}
                            />
                            <input
                                className="h-8 w-full truncate bg-transparent text-sm placeholder:text-xs focus:outline-none"
                                placeholder={t('order-search-placeholder')}
                                value={searchValue}
                                onChange={(e) => onSearchChange(e.target.value)}
                                autoFocus
                            />
                            {searchValue && (
                                <button
                                    onClick={clearSearch}
                                    className="text-grayscale-500 hover:text-grayscale-700"
                                >
                                    <CloseCircle size={14} />
                                </button>
                            )}
                        </div>
                    ) : (
                        <h3 className="text-lg font-bold text-grayscale-950">
                            {t('order-history')}
                        </h3>
                    )}
                    <button
                        onClick={toggleSearch}
                        aria-label="Toggle search"
                        type="button"
                    >
                        {showSearch ? (
                            <CloseCircle
                                className="text-grayscale-950"
                                size={20}
                            />
                        ) : (
                            <SearchNormal1
                                className="text-grayscale-950"
                                size={20}
                            />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile navigation tabs */}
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
