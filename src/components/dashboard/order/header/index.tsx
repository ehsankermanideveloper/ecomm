'use client'
import BackButtonMobile from '@/components/mobileLayout/BackButtonMobile'
import SearchButtonMobile from '@/components/mobileLayout/SearchButtonMobile'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import useOrderCount from '@/queries/order/useOrderCount'
import { useTranslations } from 'next-intl'
import { useParams, usePathname } from 'next/navigation'
import { useMemo } from 'react'

export default function OrderHeader() {
    const t = useTranslations()
    const pathname = usePathname()
    const { slug } = useParams()

    const { current, delivered, canceled, returned } = useOrderCount()

    const tabs = useMemo(
        () => [
            {
                name: t('order-current'),
                link: '/dashboard/order/current',
                count: current,
                key: 'current',
            },
            {
                name: t('delivered'),
                link: '/dashboard/order/delivered',
                count: delivered,
                key: 'delivered',
            },
            {
                name: t('canceled'),
                link: '/dashboard/order/canceled',
                count: canceled,
                key: 'canceled',
            },
            {
                name: t('returned'),
                link: '/dashboard/order/returned',
                count: returned,
                key: 'returned',
            },
        ],
        [current, delivered, canceled, returned]
    )

    return (
        !pathname.includes(`/dashboard/order/${slug}/details`) && (
            <>
                <div className="flex w-full items-center justify-between lg:hidden">
                    <BackButtonMobile url="/dashboard/" />
                    <span className="text-lg font-semibold text-[#252525] lg:text-2xl">
                        {t('order-history')}
                    </span>
                    <SearchButtonMobile url="/search" />
                </div>
                <div className="hidden w-full items-center justify-between lg:flex">
                    <span className="text-lg font-semibold text-[#252525] lg:text-2xl">
                        {t('order-history')}
                    </span>
                </div>

                <nav className="mt-6 flex w-full gap-8 overflow-x-auto overflow-y-hidden border-b border-[#E7E7E7]">
                    {tabs
                        .filter((tab) => tab.count !== 0)
                        .map((tab) => (
                            <Link
                                key={`tab-${tab.name}`}
                                // @ts-expect-error
                                href={tab?.link}
                                className={cn(
                                    '-mb-[0.0625rem] flex items-center gap-3 border-b-2 border-transparent pb-2.5 text-xs font-medium capitalize text-[#B0B0B0] duration-200 lg:text-lg',

                                    slug === tab.key &&
                                        'border-[#4A8CE7] text-[#4A8CE7]'
                                )}
                                aria-current={
                                    pathname === tab.link ? 'page' : undefined
                                }
                            >
                                {tab.name}
                                <div
                                    className={cn(
                                        'flex aspect-square w-5 items-center justify-center rounded-full bg-[#B0B0B0] text-xs text-white',

                                        slug === tab.key &&
                                            'bg-[#4A8CE7] text-white'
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
