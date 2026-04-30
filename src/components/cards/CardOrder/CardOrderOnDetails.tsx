'use client'
import { OrderReceipt } from '@/app/[locale]/dashboard/order/_components/shared'
import { ShippingInfo as CardOrderShipping } from '@/app/[locale]/dashboard/order/_components/shared'
import { useRouter } from '@/navigation'
import { ResultOrderDetails } from '@/queries/order/type'
import { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import OrderItemOnList from '../CardOrderItem/OrderItemOnList'

export default function CardOrderOnDetails({
    order,
}: {
    order: ResultOrderDetails
}) {
    const t = useTranslations()
    const router = useRouter()
    const { slug, code } = useParams()

    const [showProduct, setShowProduct] = useState<boolean>(true)

    const handleClick = (id: string) => {
        // @ts-expect-error
        if (!code) router.push(`/dashboard/order/${slug}/details/${id}`)
    }

    return (
        <div className="relative z-0 rounded-2xl border border-grayscale-100 bg-white p-4 lg:px-6">
            {/* header */}
            <div className="w-full">
                {/* <HeaderOrderCard {...order} /> */}

                <section className="hidden w-full lg:flex">
                    {order?.cart && <CardOrderShipping order={order} />}
                </section>
            </div>

            {/* items */}
            <div className="py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="mb-4 text-lg font-semibold">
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
                            link={`/product/${item.productInstance?.slug}`}
                        />
                    ))}
                </div>
            </div>

            {order?.orderTab === OrderTabEnum.DELIVERED && <OrderReceipt />}
        </div>
    )
}
