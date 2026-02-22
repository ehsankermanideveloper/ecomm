'use client'
import { cn } from '@/lib/utils'

import useOrderList from '@/queries/order/useOrderCount'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function OrderHeader() {
    const { locale, type } = useParams()

    const { orderCounts } = useOrderList()

    return (
        <>
            <nav className="mt-6 flex w-full gap-8 overflow-x-auto overflow-y-hidden border-b border-[#E7E7E7] scroll-0">
                {orderCounts?.data?.result?.map((tab) => (
                    <Link
                        key={`tab-${tab?.type}`}
                        href={`/${locale}/dashboard/order/${String(tab?.type)}`}
                        className={cn(
                            '-mb-[0.0625rem] flex items-center gap-3 border-b-2 border-transparent pb-2.5 text-xs font-medium capitalize text-[#B0B0B0] duration-200 lg:text-lg',

                            type === String(tab?.type) &&
                                'border-primary-600 text-primary-600'
                        )}
                    >
                        {tab?.title}
                        <div
                            className={cn(
                                'flex aspect-square w-5 items-center justify-center rounded-full bg-[#B0B0B0] text-xs text-white',

                                type === String(tab?.type) &&
                                    'bg-primary-600 text-white'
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
