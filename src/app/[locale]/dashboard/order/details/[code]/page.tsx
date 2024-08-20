'use client'
import CardOrderItem from '@/components/cards/product-order'
import HeaderOrderCard from '@/components/dashboard/order/headerOrderCard'
import CardOrderShipping from '@/components/dashboard/order/shipping'
import { Link, useRouter } from '@/navigation'
import { ArrowDown2, ArrowLeft, ArrowUp2, ReceiptDiscount } from 'iconsax-react'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

export default function Details() {
    const router = useRouter()
    const pathname = usePathname()

    const [showProduct, setShowProduct] = useState<boolean>(true)

    const data = Array.from({ length: 4 })

    return (
        <>
            <div className="flex items-center border-b border-[#E7E7E7] pb-4">
                <button
                    type="button"
                    className="flex items-center gap-2 text-2xl font-semibold text-[#252525]"
                    onClick={() => {
                        router.back()
                    }}
                >
                    <ArrowLeft size={32} /> Order Details
                </button>

                {/* Download Receipt */}
                <div className="ms-auto flex items-center gap-2 font-medium text-[#3570DB]">
                    <ReceiptDiscount size={20} variant="Outline" />
                    <Link href={'#'} className="underline">
                        Download Your Receipt
                    </Link>
                </div>
            </div>

            <div className="flex items-center justify-between border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <p>If you wish, you can pay online</p>

                <button
                    type="button"
                    className="shadow-[0px 1px 2px 0px #1018280D] rounded-md border border-[#F4B2AD] px-3.5 py-2 text-sm font-semibold text-[#AA332B] shadow"
                >
                    Online Payment
                </button>
            </div>

            <div className="flex items-center gap-6 border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Date add: </span>
                    <span className="text-[#252525]">9 / May / 2024</span>
                </div>

                <div>
                    <span>Date add: </span>
                    <span className="text-[#252525]">380758229</span>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Receiver delivery: </span>
                    <span className="text-[#252525]">Jennifer Rass</span>
                </div>

                <div>
                    <span>Location: </span>
                    <span className="text-[#252525]">
                        Dubai - DubaiMall, Floor 10
                    </span>
                </div>

                <div className="w-full">
                    <span>Phone Number: </span>
                    <span className="text-[#252525]">+971 50 1234567</span>
                </div>
            </div>

            <div className="flex items-center gap-6 border-b border-[#E7E7E7] py-4 text-lg font-medium text-[#888888]">
                <div>
                    <span>Date add: </span>
                    <span className="text-[#252525]">$750</span>
                </div>

                <div>
                    <span>Profit Purchase: </span>
                    <span className="text-[#252525]">$35.94</span>
                </div>

                <div>
                    <span>Shipping cost (based on weight and volume): </span>
                    <span className="text-[#252525]">$20.00</span>
                </div>
            </div>

            <div className="mt-6">
                <div className="rounded-2xl border border-[#E7E7E7] bg-white px-6 py-4">
                    {/* header */}
                    <HeaderOrderCard />

                    <CardOrderShipping />

                    {/* items */}
                    <div className="py-4">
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
                                maxHeight: showProduct
                                    ? data?.length * 72 + 24
                                    : 0,
                                marginTop: showProduct ? 12 : 0,
                            }}
                        >
                            {data?.map((_, index) => (
                                <CardOrderItem key={`order-list-${index}`} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* buttons */}
            <div className="mt-10 flex items-center gap-6">
                <button
                    type="button"
                    className="rounded-md border border-[#2B59C3] bg-[#2B59C3] px-[18px] py-2.5 font-semibold text-white"
                    style={{
                        boxShadow: `0px 1px 2px 0px #1018280D`,
                    }}
                >
                    Repurchase goods
                </button>

                <div className="h-11 border-l border-[#E7E7E7]" />

                <button
                    type="button"
                    className="rounded-md border border-[#FDF4F3] bg-[#FDF4F3] px-[18px] py-2.5 font-semibold text-[#AA332B]"
                    style={{
                        boxShadow: `0px 1px 2px 0px #1018280D`,
                    }}
                >
                    Cancel Order
                </button>
            </div>
        </>
    )
}
