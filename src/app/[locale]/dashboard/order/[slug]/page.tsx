'use client'
import CardOrder from '@/components/cards/orders'
import CardOrderReturned from '@/components/dashboard/order/returned'
import Image from '@/components/image'
import { ResultOrder } from '@/queries/order/type'
import useOrder from '@/queries/order/useOrder'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function OrderSlug() {
    const { slug } = useParams()

    const [query, setQuery] = useState<string | null>(null)
    const [result, setResult] = useState<ResultOrder[]>()

    useEffect(() => {
        switch (slug) {
            case 'current':
                setQuery('status[0]=3&status[1]=4&status[2]=7&status[3]=1')
                break
            case 'delivered':
                setQuery('status[0]=8')
                break
            case 'canceled':
                setQuery('status[0]=5')
                break
            case 'returned':
                setQuery(null) // No need for API call, just show static data
                setResult(
                    Array.from({ length: 3 }, (_, index) => ({
                        id: `returned-${index}`,
                    }))
                )
                break
            default:
                setQuery(null)
        }
    }, [slug])

    const { result: data } = useOrder(query || '') // Use empty string if query is null

    useEffect(() => {
        if (data) setResult(data)
    }, [data])

    return (
        <div className="mt-7 flex flex-col gap-6">
            {result?.length ? (
                result?.map((item) =>
                    slug === 'returned' ? (
                        <CardOrderReturned key={item.id} {...item} />
                    ) : (
                        <CardOrder key={item.id} {...item} />
                    )
                )
            ) : (
                <div className="flex flex-1 items-center justify-center py-20">
                    <Image
                        alt="Placeholder Order"
                        src="/images/dashboard/placeholder-order.svg"
                        className="w-96"
                        width={384}
                        height={384}
                    />
                </div>
            )}
        </div>
    )
}
