import Image from '@/components/image'
import { Link } from '@/navigation'
import { OrderItems } from '@/queries/order/type'
import React from 'react'

export default function CardOrderItem({
    id,
    product,
    productInstance,
    qty,
    status,
    store,
}: OrderItems) {
    return (
        <>
            <div className="flex items-center gap-4">
                <div className="overflow-hidden rounded-md">
                    <Image
                        src={'/images/dashboard/shoes.png'}
                        alt=""
                        width={72}
                        height={72}
                    />
                </div>

                <div className="flex flex-1 gap-2.5 text-[#252525]">
                    <div className="flex flex-col gap-1.5">
                        <p className="text-base font-semibold">
                            {productInstance?.title}
                        </p>

                        <div className="flex items-center gap-4 text-sm font-medium">
                            <div className="flex items-center gap-1 text-[#888888]">
                                Color:
                                <span className="ms-1 aspect-square w-4 rounded-full bg-[#4A8CE7]"></span>
                                <span>blue</span>
                            </div>

                            <span>12 Month Warranty</span>

                            <Link
                                href={'#'}
                                className="text-[#C69B08] underline"
                            >
                                BSCStore
                            </Link>
                        </div>
                    </div>

                    <span className="ms-auto text-lg font-bold">150$</span>
                </div>
            </div>
        </>
    )
}
