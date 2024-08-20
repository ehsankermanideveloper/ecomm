'use client'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { Link } from '@/navigation'
import { ArrowDown2, ArrowUp2, ReceiptDiscount } from 'iconsax-react'
import { useState } from 'react'
import CardOrderItem from '../product-order'
import { ResultOrder } from '@/queries/order/type'

export default function CardOrder({ status, items }: ResultOrder) {
    const [showProduct, setShowProduct] = useState<boolean>(true)

    const data = Array.from({ length: 4 })

    const dataLength = data?.length

    return (
        <div className="relative z-0 rounded-2xl border border-[#E7E7E7] bg-white px-6 py-4">
            {/* header */}
            <HeaderOrderCard type="Delivered" />

            <CardOrderShipping />

            {/* items */}
            <div className="border-b border-[#E7E7E7] py-4">
                <div className="relative z-50 flex items-center justify-between text-[#252525]">
                    <span className="text-lg font-semibold">Item (8)</span>

                    <button
                        type="button"
                        onClick={() => setShowProduct(!showProduct)}
                    >
                        {showProduct ? (
                            <ArrowUp2 variant="Outline" size={24} />
                        ) : (
                            <ArrowDown2 variant="Outline" size={24} />
                        )}
                    </button>
                </div>

                {/* list product */}
                <Link
                    href={`/dashboard/order/details/77777777`}
                    className={`relative flex w-full flex-col gap-3 overflow-hidden duration-200`}
                    style={{
                        maxHeight: showProduct ? 3 * 72 + 24 : 0,
                        marginTop: showProduct ? 12 : 0,
                    }}
                >
                    {items?.map((_, index) => (
                        <CardOrderItem key={`order-list-${index}`} />
                    ))}

                    {showProduct && items?.length > 3 && (
                        <div className="absolute bottom-0 z-10 h-20 w-full bg-gradient-to-b from-white/20 to-white to-100%" />
                    )}
                </Link>
            </div>

            {/* Download Receipt */}
            <div className="mt-4 flex items-center gap-2 font-medium text-[#3570DB]">
                <ReceiptDiscount size={20} variant="Outline" />
                <Link href={'#'} className="underline">
                    Download Your Receipt
                </Link>
            </div>
        </div>
    )
}
