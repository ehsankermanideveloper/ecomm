import Divider from '@/components/divider'
import ShowPrice from '@/components/showPrice'
import { ResultOrder } from '@/queries/order/type'
import { useTranslations } from 'next-intl'
import { memo } from 'react'
import { MobileOrderCardHeader, MobileOrderCardItems } from '.'

/**
 * MobileOrderCard Component
 *
 * Mobile-specific order card with simplified header and conditional item display
 * Shows only order number and total amount in header
 * Shows only product images when there are multiple items
 *
 * @param order - Order data containing all order-related information
 */
const MobileOrderCard = memo((order: ResultOrder) => {
    const t = useTranslations()
    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white px-3 py-4">
            <div className="flex flex-col gap-3">
                {/* Order header with order number, total amount, and delivery badges */}
                <MobileOrderCardHeader {...order} />

                {/* Order items list - mobile version */}
                <MobileOrderCardItems
                    header={
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex w-full items-center gap-2">
                                <div className="flex items-center text-nowrap">
                                    <span className="text-sm font-normal text-grayscale-600 ">
                                        {t('order-items')}
                                        ({order.items?.length || 0})
                                    </span>
                                </div>
                                <Divider />
                                {order.cart?.invoice?.total && (
                                    <ShowPrice
                                        price={order.cart.invoice.total}
                                        className="text-base font-bold text-grayscale-950"
                                    />
                                )}
                            </div>
                        </div>
                    }
                    items={order.items}
                />
            </div>
        </div>
    )
})

MobileOrderCard.displayName = 'MobileOrderCard'

export default MobileOrderCard
