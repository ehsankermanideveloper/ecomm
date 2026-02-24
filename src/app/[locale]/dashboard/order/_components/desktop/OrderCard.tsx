'use client'
import Divider from '@/components/divider'
import { ResultOrder } from '@/queries/order/type'
import { usePathname } from 'next/navigation'
import { memo } from 'react'
import { OrderCardHeaderActions, OrderItemsCard } from '.'
import { DeliveryStatus, Distance } from '../shared'
import { useTranslations } from 'next-intl'

/**
 * OrderCard Component
 *
 * A presentational component that displays order information in a card format.
 * This component is optimized with React.memo to prevent unnecessary re-renders
 * when parent components update.
 *
 * @param order - Order data containing all order-related information
 */
const OrderCard = memo((order: ResultOrder) => {
    const pathname = usePathname()
    const isCancelledPage = pathname?.includes('CANCELLED')
    const t = useTranslations()

    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white px-3 py-4 lg:px-6">
            <div className="flex flex-col gap-4">
                {/* Order header with order ID and status */}
                <OrderCardHeaderActions {...order} />

                {/* Delivery information section */}
                <div className="flex items-center justify-between">
                    <Distance
                        source={order.source}
                        destination={order.destination}
                    />
                        <DeliveryStatus {...order} />
                </div>

                {/* Order items list */}
                <OrderItemsCard
                    header={
                        <div className="flex items-center gap-2 mt-4">
                            <div className="flex items-center text-nowrap">
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {t('order-items')}
                                    ({order.items?.length || 0})
                                </span>
                            </div>
                            <Divider />
                        </div>
                    }
                    items={order.items}
                    orderType={order.orderTab}
                    orderCode={order.orderCode}
                />
            </div>
        </div>
    )
})

OrderCard.displayName = 'OrderCard'

export default OrderCard
