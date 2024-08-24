'use client'
import CardOrderDelivered from '@/components/cards/orders'
import CardOrderReturned from '@/components/dashboard/order/returned'
import useOrderCurrent from '@/queries/order/useOrderCurrent'
import { useParams } from 'next/navigation'

const data = Array.from({ length: 3 })

export default function OrderSlug() {
    const { slug } = useParams()

    const { result: currentOrder } = useOrderCurrent()

    return (
        <div className="mt-7 flex flex-col gap-6">
            {slug === 'current' &&
                currentOrder?.map((item) => (
                    <CardOrderDelivered
                        key={`delivered-card-${item.id}`}
                        {...item}
                    />
                ))}

            {slug === 'delivered' &&
                data?.map((_, index) => (
                    <CardOrderDelivered key={`delivered-card-${index}`} />
                ))}

            {slug === 'returned' &&
                data?.map((_, index) => (
                    <CardOrderReturned key={`returned-card-${index}`} />
                ))}
        </div>
    )
}
