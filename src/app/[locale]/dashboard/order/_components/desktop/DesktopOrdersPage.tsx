'use client'

import { Button } from '@/components/ui/button'
import { Pagination } from '@/components/ui/pagination'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { ResultOrder } from '@/queries/order/type'
import { CardOrderReturned } from '../shared'
import OrderCard from './OrderCard'
import OrdersPageHeader from './OrdersPageHeader'
import Divider from '@/components/divider'

/**
 * Empty state component for when no orders exist
 */
const EmptyOrdersState = ({ onShopNow }: { onShopNow: () => void }) => {
    const t = useTranslations()

    return (
        <div className="flex w-full flex-1 flex-col items-center justify-center gap-4 py-20">
             <Image
                   loading="lazy"
                alt="Placeholder Order"
                src="/images/dashboard/placeholder-order.svg"
                width={250}
                height={200}
                priority={false}
            />
            <p className="text-2xl font-semibold text-grayscale-950">
                {t('no-orders')}
            </p>
            <p className="text-center text-sm font-medium text-grayscale-700">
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
 * DesktopOrdersPage component - Desktop-specific UI layout for order lists
 * Receives data and callbacks as props from parent OrdersPage
 */
interface DesktopOrdersPageProps {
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

export default function DesktopOrdersPage({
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
}: DesktopOrdersPageProps) {
    const t = useTranslations()

    // Render order item based on type
    const renderOrderItem = useCallback(
        (item: ResultOrder) => {
            if (isReturnedOrder) {
                return <CardOrderReturned key={item.id} {...item} />
            }
            return <OrderCard key={item.id} {...item} />
        },
        [isReturnedOrder]
    )

    return (
        <div className="w-full rounded-2xl bg-white p-6">
            <OrdersPageHeader
                searchValue={searchValue}
                onSearchChange={onSearchChange}
                clearSearch={clearSearch}
            />
            <div className="mt-4 flex flex-col gap-4">
                {isLoading ? (
                    <div className="flex min-h-[400px] items-center justify-center">
                        {/* Desktop loading state */}
                    </div>
                ) : hasError ? (
                    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4">
                        <p className="text-lg font-semibold text-grayscale-950">
                            {t('order-error-loading')}
                        </p>
                        <Button onClick={onRetry}>{t('order-retry')}</Button>
                    </div>
                ) : !hasOrders ? (
                    <EmptyOrdersState onShopNow={onShopNow} />
                ) : (
                    <>
                        <div className="flex flex-col gap-4">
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
