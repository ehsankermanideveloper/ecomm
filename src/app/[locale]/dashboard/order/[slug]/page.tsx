'use client'
import React, { useEffect } from 'react'
import CardOrderDelivered from '@/components/cards/orders'
import { useParams } from 'next/navigation'
import CardOrderReturned from '@/components/dashboard/order/returned'
import useOrderData from '@/queries/order/useOrderData'

const data = Array.from({ length: 3 })

export default function OrderSlug() {
    const { slug } = useParams()

    const { result } = useOrderData()

    return (
        <div className="mt-7 flex flex-col gap-6">
            {slug === 'current' &&
                result?.map((item) => (
                    <CardOrderDelivered
                        key={`delivered-card-${item.id}`}
                        {...item}
                    />
                ))}

            {slug === 'delivered' &&
                data?.map((_, index) => (
                    <CardOrderDelivered key={`delivered-card-${index}`} />
                ))}

            {slug === 'returned' &&
                data?.map((_, index) => (
                    <CardOrderReturned key={`returned-card-${index}`} />
                ))}
        </div>
    )
}
