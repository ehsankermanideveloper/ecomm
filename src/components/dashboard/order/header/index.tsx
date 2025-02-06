'use client'
import BackButtonMobile from '@/components/mobileLayout/BackButtonMobile'
import SearchButtonMobile from '@/components/mobileLayout/SearchButtonMobile'
import { cn } from '@/lib/utils'

import useOrderCount from '@/queries/order/useOrderCount'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function OrderHeader() {
    const t = useTranslations()
    const { locale, slug } = useParams()

    const { orderCounts } = useOrderCount()

    return (
        <>
            <div className="flex w-full items-center justify-between lg:hidden">
                <BackButtonMobile url={`${locale}/dashboard/`} />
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
                {orderCounts?.data?.result
                    ?.filter((tab) => Number(tab?.count) > 0)
                    .map((tab) => (
                        <Link
                            key={`tab-${tab?.type}`}
                            href={`/${locale}/dashboard/order/${String(tab?.type)}`}
                            className={cn(
                                '-mb-[0.0625rem] flex items-center gap-3 border-b-2 border-transparent pb-2.5 text-xs font-medium capitalize text-[#B0B0B0] duration-200 lg:text-lg',

                                slug === String(tab?.type) &&
                                    'border-[#4A8CE7] text-[#4A8CE7]'
                            )}
                        >
                            {tab?.title}
                            <div
                                className={cn(
                                    'flex aspect-square w-5 items-center justify-center rounded-full bg-[#B0B0B0] text-xs text-white',

                                    slug === String(tab?.type) &&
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
}
