'use client'
import CardOrder from '@/components/cards/CardOrder/CardOrderOnList'
import CardOrderReturned from '@/components/dashboard/order/returned'
import useLoading from '@/hooks/useLoading'
import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import Image from 'next/image'

export default function Orders() {
    const { type } = useParams()
    const { setLoading } = useLoading()

    const { orders } = useOrderList(type as string)

    useEffect(() => {
        if (orders?.isLoading) setLoading(orders?.isLoading)
        else setLoading(false)
    }, [orders?.isLoading])

    return (
        <div className="mt-7 flex flex-col gap-6">
            {orders?.data?.pages?.map((page,index) =>
                page?.pagination?.total === 0 ? (
                    <div key={index} className="flex flex-1 items-center justify-center py-20">
                        <Image
                            alt="Placeholder Order"
                            src="/images/dashboard/placeholder-order.png"
                            className="w-96"
                            width={384}
                            height={384}
                        />
                    </div>
                ) : (
                    page?.result?.map((item) =>
                        type === OrderTabEnum.RETURNED ? (
                            <CardOrderReturned key={item.id} {...item} />
                        ) : (
                            <CardOrder key={item?.id} {...item} />
                        )
                    )
                )
            )}
        </div>
    )
}
