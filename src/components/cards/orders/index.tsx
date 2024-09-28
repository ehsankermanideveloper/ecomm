'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { Link, usePathname, useRouter } from '@/navigation'
import { ResultOrder } from '@/queries/order/type'
import { ArrowDown2, ArrowUp2, ReceiptDiscount } from 'iconsax-react'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import CardOrderItem from '../product-order'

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
                    price={cart?.invoice?.totalPrice}
                />

                {deliveredAt && (
                    <CardOrderShipping
                        status={status?.type ?? 0}
                        date={deliveredAt}
                    />
                )}
            </button>

            {/* items */}
            <div className="border-b border-grayscale-100 py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="text-lg font-semibold">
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
                    className={`relative flex w-full flex-col gap-3 overflow-hidden duration-200 ${!code ? 'cursor-pointer' : ''}`}
                    style={{
                        maxHeight: showProduct ? 3 * 72 + 24 : 0,
                        marginTop: showProduct ? 12 : 0,
                    }}
                    onClick={() => orderCode && handleClick(orderCode)}
                >
                    {products?.map((item, index) => (
                        <CardOrderItem
                         key={`order-list-${index}`} {...item} />
                    ))}

                    {showProduct && products && products?.length > 3 && (
                        <div className="absolute bottom-0 z-10 h-20 w-full bg-gradient-to-b from-white/20 to-white to-100%" />
                    )}
                </div>
            </div>

            {/* Download Receipt */}
            <div className="mt-4 flex items-center gap-2 font-medium text-[#3570DB]">
                <ReceiptDiscount size="1.25rem" variant="Outline" />
                <Link href={'#'} className="underline">
                    Download Your Receipt
                </Link>
            </div>
        </div>
    )
}
