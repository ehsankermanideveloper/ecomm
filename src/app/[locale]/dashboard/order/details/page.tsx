'use client'
import CardOrder from '@/components/cards/orders'
import HeaderOrderCard from '@/components/cards/orders/header'
import CardOrderShipping from '@/components/cards/orders/shipping'
import CardOrderItem from '@/components/cards/product-order'
import { useRouter } from '@/navigation'
import {
    ArrowDown2,
    ArrowLeft,
    ArrowUp2,
    Link,
    ReceiptDiscount,
} from 'iconsax-react'
import React, { useState } from 'react'

export default function Details() {
    const router = useRouter()

    const [showProduct, setShowProduct] = useState<boolean>(true)

    const data = Array.from({ length: 4 })

    const dataLength = data?.length
    return (
        <div className="h-full rounded-2xl bg-white px-6 py-7">
            <div className="flex border-b border-[#E7E7E7] pb-4">
                <button
                    type="button"
                    className="flex items-center gap-2 text-2xl font-semibold text-[#252525]"
                    onClick={() => {
                        router.back()
                    }}
                >
                    <ArrowLeft size={32} /> Order Details
                </button>
            </div>

            <div className="flex items-center justify-between border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>
            </div>
            <div className="flex items-center justify-between border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>
            </div>
            <div className="flex items-center justify-between border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>
            </div>
            <div className="flex items-center justify-between border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>
            </div>

            <div className="mt-6">
                <div className="cursor-pointer rounded-2xl border border-[#E7E7E7] bg-white px-6 py-4">
                    {/* header */}
                    <HeaderOrderCard />

                    <CardOrderShipping />

                    {/* items */}
                    <div className="border-b border-[#E7E7E7] py-4">
                        <div className="flex items-center justify-between text-[#252525]">
                            <span className="text-lg font-semibold">
                                Item (8)
                            </span>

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
                        <div
                            className={`relative flex w-full flex-col gap-3 overflow-hidden duration-200`}
                            style={{
                                maxHeight: showProduct ? 3 * 72 + 24 : 0,
                                marginTop: showProduct ? 12 : 0,
                            }}
                        >
                            {data?.map((_, index) => (
                                <CardOrderItem key={`order-list-${index}`} />
                            ))}

                            {showProduct && dataLength > 3 && (
                                <div className="absolute bottom-0 z-10 h-20 w-full bg-gradient-to-b from-white/20 to-white to-100%" />
                            )}
                        </div>
                    </div>

                    {/* Download Receipt */}
                    <div className="mt-4 flex items-center gap-2 font-medium text-[#3570DB]">
                        <ReceiptDiscount size={20} variant="Outline" />
                        <Link href={'#'} className="underline">
                            Download Your Receipt
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
