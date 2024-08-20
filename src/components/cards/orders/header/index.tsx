import { Link } from '@/navigation'
import { TickCircle } from 'iconsax-react'
import React from 'react'

export default function HeaderOrderCard() {
    return (
        <Link
            href={'order/details'}
            className="flex flex-col gap-2 border-b border-[#E7E7E7] pb-4"
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    <TickCircle variant="Bold" size={24} color="#6DCB23" />
                    <span className="text-lg font-semibold text-[#252525]">
                        Delivered
                    </span>
                </div>

                {/* price */}
                <span className="ext-[#252525] text-xl font-bold">
                    $ 150.00
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-sm font-medium text-[#888888]">
                    <span>Date:</span>

                    {/* date delivered */}
                    <span className="text-[#252525]">9 / May / 2024</span>
                </div>

                <div className="text-sm font-medium text-[#888888]">
                    <span>Order Code:</span>

                    {/* code delivered */}
                    <span className="text-[#252525]">380758229</span>
                </div>
            </div>
        </Link>
    )
}
