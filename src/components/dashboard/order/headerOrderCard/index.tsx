'use client'
import { Link, usePathname, useRouter } from '@/navigation'
import { CloseCircle, InfoCircle, MoreCircle, TickCircle } from 'iconsax-react'
import { useParams } from 'next/navigation'
import React from 'react'

type Props = {
    type?: 'Current Order' | 'Delivered' | 'Canceled' | 'Returned'
}

export default function HeaderOrderCard({}: Props) {
    const router = useRouter()
    const pathname = usePathname()
    const { slug } = useParams()
    return (
        <div
            className={`flex flex-col gap-2 border-b border-[#E7E7E7] pb-4 ${pathname == '/dashboard/order/details' ? '' : 'cursor-pointer'}`}
            onClick={() => {
                if (pathname !== '/dashboard/order/details')
                    router.push('/dashboard/order/details')
            }}
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    {slug === 'current' && (
                        <MoreCircle variant="Bold" size={24} color="#3570DB" />
                    )}
                    {slug === 'delivered' && (
                        <TickCircle variant="Bold" size={24} color="#6DCB23" />
                    )}
                    {slug === 'canceled' && (
                        <CloseCircle variant="Bold" size={24} color="#DF5D54" />
                    )}
                    {slug === 'returned' && (
                        <InfoCircle variant="Bold" size={24} color="#E5C60D" />
                    )}
                    <span className="text-lg font-semibold text-[#252525]">
                        {slug === 'current' && 'Current Order'}
                        {slug === 'delivered' && 'Delivered Order'}
                        {slug === 'canceled' && 'Canceled Order'}
                        {slug === 'returned' && 'Returned Order'}
                    </span>
                </div>

                {/* price */}
                <span className="ext-[#252525] text-xl font-bold">
                    $ 150.00
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-sm font-medium text-[#888888]">
                    <span>Date: </span>

                    {/* date delivered */}
                    <span className="text-[#252525]">9 / May / 2024</span>
                </div>

                <div className="ms-6 text-sm font-medium text-[#888888]">
                    <span>Order Code:</span>

                    {/* code delivered */}
                    <span className="text-[#252525]">380758229</span>
                </div>
            </div>
        </div>
    )
}
