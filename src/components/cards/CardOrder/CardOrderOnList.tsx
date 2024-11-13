'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { Link, usePathname, useRouter } from '@/navigation'
import { OrderStatusTypeEnum, ResultOrder } from '@/queries/order/type'
import { ArrowDown2, ArrowUp2, ReceiptDiscount } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import CardOrderItem from '../CardOrderItem/CardOrderItemOnDetails'
import OrderReceipt from '@/components/dashboard/order/OrderReceipt'
import OrderItemOnList from '../CardOrderItem/OrderItemOnList'

export default function CardOrder({
    status,
    items: products,
    orderCode,
    trackingCode,
    deliveredAt,
    id,
    instanceStatusType,
    cart,
    createdAt,
    sentAt,
    shippedAt,
}: ResultOrder) {
    const router = useRouter()
    const pathname = usePathname()
    const { slug, code } = useParams()

    const [showProduct, setShowProduct] = useState<boolean>(true)

    const handleClick = (id: string) => {
        // @ts-expect-error
        if (!code) router.push(`/dashboard/order/${slug}/details/${id}`)
    }

    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white px-6 py-4">
            {/* header */}
            <button
                type="button"
                className="w-full"
                onClick={() => orderCode && handleClick(orderCode)}
            >
                <HeaderOrderCard {...{ createdAt, orderCode }} />

                <section className="hidden lg:flex">
                    {status && (
                        <CardOrderShipping status={status} cart={cart} />
                    )}
                </section>
            </button>

            {/* items */}
            <div className="border-b border-grayscale-100 py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="text-sm font-semibold lg:text-lg">
                        Item ({products?.length})
                    </span>

                    <button
                        type="button"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {showProduct ? (
                            <ArrowUp2 variant="Outline" size="1.5rem" />
                        ) : (
                            <ArrowDown2 variant="Outline" size="1.5rem" />
                        )}
                    </button>
                </div>

                {/* list product */}
                <div
                    className={`relative flex w-full flex-col gap-3 duration-200 ${!code ? 'cursor-pointer' : ''}`}
                    onClick={() => orderCode && handleClick(orderCode)}
                >
                    {products?.map((item, index) => (
                        <OrderItemOnList
                            key={`order-list-${index}`}
                            {...item}
                        />
                    ))}
                </div>
            </div>

            {status?.type === OrderStatusTypeEnum.DELIVERED && <OrderReceipt />}
        </div>
    )
}
