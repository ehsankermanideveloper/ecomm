'use client'
import CardOrder from '@/components/cards/orders'
import { useRouter } from '@/navigation'
import { ArrowLeft } from 'iconsax-react'
import React from 'react'

export default function Details() {
    const router = useRouter()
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
                <CardOrder />
            </div>
        </div>
    )
}
