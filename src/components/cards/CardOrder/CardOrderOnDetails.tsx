'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import OrderReceipt from '@/components/dashboard/order/OrderReceipt'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { usePathname, useRouter } from '@/navigation'
import { OrderStatusTypeEnum, ResultOrder } from '@/queries/order/type'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import CardOrderItemOnDetails from '../CardOrderItem/CardOrderItemOnDetails'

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
                <HeaderOrderCard
                    {...{ createdAt, orderCode }}
                    price={cart?.invoice?.total}
                />

                <section className="hidden lg:visible">
                    {status && <CardOrderShipping status={status} />}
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
                        <CardOrderItemOnDetails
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
