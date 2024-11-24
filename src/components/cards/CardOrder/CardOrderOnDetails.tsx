'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import OrderReceipt from '@/components/dashboard/order/OrderReceipt'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { useRouter } from '@/navigation'
import { OrderStatusTypeEnum, ResultOrder } from '@/queries/order/type'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import OrderItemOnList from '../CardOrderItem/OrderItemOnList'
import { useTranslations } from 'next-intl'

export default function CardOrder({ ...order }: ResultOrder) {
    const t = useTranslations()
    const router = useRouter()
    const { slug, code } = useParams()

    const [showProduct, setShowProduct] = useState<boolean>(true)

    const handleClick = (id: string) => {
        // @ts-expect-error
        if (!code) router.push(`/dashboard/order/${slug}/details/${id}`)
    }

    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white px-6 py-4">
            {/* header */}
            <div className="w-full">
                <HeaderOrderCard {...order} />

                <section className="hidden w-full lg:flex">
                    {order?.status && (
                        <CardOrderShipping
                            status={order?.status}
                            cart={order?.cart}
                        />
                    )}
                </section>
            </div>

            {/* items */}
            <div className="border-b border-grayscale-100 py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="text-sm font-semibold lg:text-lg">
                        {t('item')} ({order?.items?.length})
                    </span>

                    <button
                        type="button"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {/* {showProduct ? (
                            <ArrowUp2 variant="Outline" size="1.5rem" />
                        ) : (
                            <ArrowDown2 variant="Outline" size="1.5rem" />
                        )} */}
                    </button>
                </div>

                {/* list product */}
                <div
                    className={`relative flex w-full flex-col gap-3 duration-200 ${!code ? 'cursor-pointer' : ''}`}
                    onClick={() =>
                        order?.orderCode && handleClick(order?.orderCode)
                    }
                >
                    {order?.items?.map((item, index) => (
                        <OrderItemOnList
                            key={`order-list-${index}`}
                            {...item}
                        />
                    ))}
                </div>
            </div>

            {order?.status?.type === OrderStatusTypeEnum.DELIVERED && (
                <OrderReceipt />
            )}
        </div>
    )
}
