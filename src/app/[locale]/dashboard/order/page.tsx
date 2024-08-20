import Search from '@/components/dashboard/order/search'
import Tabs from '@/components/dashboard/order/tabs'
import React from 'react'

export default function Order() {
    return (
        <div className="rounded-2xl bg-white px-6 py-7">
            {/* header */}
            <div className="flex w-full items-center justify-between">
                <span className="text-2xl font-semibold text-[#252525]">
                    Order History
                </span>
                <Search />
            </div>

            {/* tabs */}
            <Tabs />
        </div>
    )
}
