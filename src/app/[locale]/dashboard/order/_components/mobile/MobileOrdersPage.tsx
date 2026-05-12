'use client'

import Divider from '@/components/divider'
import { Button } from '@/components/ui/button'
import { Pagination } from '@/components/ui/pagination'
import { ResultOrder } from '@/queries/order/type'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import { useCallback } from 'react'
import { CardOrderReturned } from '../shared'
import MobileOrderCard from './MobileOrderCard'
import MobileOrderHeader from './MobileOrderHeader'

/**
 * Empty state component for when no orders exist
 */
const EmptyOrdersState = ({ onShopNow }: { onShopNow: () => void }) => {
    const t = useTranslations()

    return (
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-4 py-12">
             <Image
                   loading="lazy"
                alt="Placeholder Order"
                src="/images/dashboard/placeholder-order.svg"
                width={200}
                height={160}
                priority={false}
            />
            <p className="text-xl font-semibold text-grayscale-950">
                {t('no-orders')}
            </p>
            <p className="px-4 text-center text-sm font-medium text-grayscale-700">
                {t('no-orders-description')}
            </p>
            <Button
                type="button"
                className="rounded-lg px-4 py-2.5"
                onClick={onShopNow}
            >
                {t('shop-now')}
            </Button>
        </div>
    )
}

/**
 * MobileOrdersPage component - Mobile/tablet-specific UI layout for order lists
 * Receives data and callbacks as props from parent OrdersPage
 */
interface MobileOrdersPageProps {
    orders: ResultOrder[]
    isLoading: boolean
    hasError: boolean
    hasOrders: boolean
    totalPages: number
    currentPage: number
    isReturnedOrder: boolean
    onShopNow: () => void
    onRetry: () => void
    onPageChange: (page: number) => void
    // Search props
    searchValue: string
    onSearchChange: (value: string) => void
    clearSearch: () => void
}

export default function MobileOrdersPage({
    orders,
    isLoading,
    hasError,
    hasOrders,
    totalPages,
    currentPage,
    isReturnedOrder,
    onShopNow,
    onRetry,
    onPageChange,
    searchValue,
    onSearchChange,
    clearSearch,
}: MobileOrdersPageProps) {
    const t = useTranslations()

    // Render order item based on type
    const renderOrderItem = useCallback(
        (item: ResultOrder) => {
            const orderType = item.orderTab
            const orderCode = item.orderCode

            if (isReturnedOrder) {
                return (
                    <Link
                        key={item.id}
                        href={`/dashboard/order/${orderType}/details/${orderCode}`}
                        className="block"
                    >
                        <CardOrderReturned {...item} />
                    </Link>
                )
            }
            return (
                <Link
                    key={item.id}
                    href={`/dashboard/order/${orderType}/details/${orderCode}`}
                    className="block"
                >
                    <MobileOrderCard {...item} />
                </Link>
            )
        },
        [isReturnedOrder]
    )

    return (
        <div className="w-full rounded-2xl bg-white p-4">
            <MobileOrderHeader
                searchValue={searchValue}
                onSearchChange={onSearchChange}
                clearSearch={clearSearch}
            />
            <div className="mt-3 flex flex-col gap-3">
                {isLoading ? (
                    <div className="flex min-h-[300px] items-center justify-center">
                        {/* Mobile loading state */}
                    </div>
                ) : hasError ? (
                    <div className="flex min-h-[300px] flex-col items-center justify-center gap-4">
                        <p className="text-base font-semibold text-grayscale-950">
                            {t('order-error-loading')}
                        </p>
                        <Button onClick={onRetry}>{t('order-retry')}</Button>
                    </div>
                ) : !hasOrders ? (
                    <EmptyOrdersState onShopNow={onShopNow} />
                ) : (
                    <>
                        <div className="flex flex-col gap-3">
                            {orders.map((item: ResultOrder) =>
                                renderOrderItem(item)
                            )}
                        </div>
                        {/* Pagination component */}
                        {totalPages > 1 && (
                            <>
                                <Divider />
                                <div className="flex justify-center">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={onPageChange}
                                    />
                                </div>
                            </>
                        )}
                    </>
                )}
            </div>
        </div>
    )
}
