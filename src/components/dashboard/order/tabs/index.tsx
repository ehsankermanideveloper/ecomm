'use client'
import CardOrderDelivered from '@/components/cards/orders'
import CardOrderReturned from '@/components/cards/orders/returned'
import React, { useState } from 'react'

export default function Tabs() {
    const [tabName, setTabName] = useState<string>('current order')

    const data = Array.from({ length: 3 })

    const tabs = ['current order', 'delivered', 'canceled', 'returned']

    return (
        <>
            <div className="mt-6 flex gap-8 border-b border-[#E7E7E7]">
                {tabs?.map((tab) => (
                    <button
                        key={`tab-${tab}`}
                        type="button"
                        className={`-mb-[1px] border-b-2 pb-2.5 text-lg font-medium capitalize duration-200 ${tabName === tab ? 'border-[#4A8CE7] text-[#4A8CE7]' : 'border-transparent text-[#B0B0B0]'}`}
                        onClick={() => setTabName(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="mt-7 flex flex-col gap-6">
                {tabName === 'current order' &&
                    data?.map((_, index) => (
                        <CardOrderDelivered key={`delivered-card-${index}`} />
                    ))}

                {tabName === 'delivered' &&
                    data?.map((_, index) => (
                        <CardOrderDelivered key={`delivered-card-${index}`} />
                    ))}

                {tabName === 'canceled' &&
                    data?.map((_, index) => (
                        <CardOrderDelivered key={`delivered-card-${index}`} />
                    ))}

                {tabName === 'returned' &&
                    data?.map((_, index) => (
                        <CardOrderReturned key={`delivered-card-${index}`} />
                    ))}
            </div>
        </>
    )
}
