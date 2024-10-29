'use client'
import CardOrder from '@/components/cards/CardOrder/CardOrderOnDetails'
import CardOrderReturned from '@/components/dashboard/order/returned'
import Image from '@/components/image'
import Loading from '@/components/loading/Loading'
import useOrder, { OrdersTypeEnum } from '@/queries/order/useOrder'
import { useParams } from 'next/navigation'

export default function OrderSlug() {
    const { slug } = useParams()

    const { result, loading } = useOrder(slug as OrdersTypeEnum)
    if (loading) return <Loading />

    return (
        <div className="mt-7 flex flex-col gap-6">
            {result?.length ? (
                result?.map((item) =>
                    slug === 'returned' ? (
                        <CardOrderReturned key={item.id} {...item} />
                    ) : (
                        <CardOrder key={item?.id} {...item} />
                    )
                )
            ) : (
                <div className="flex flex-1 items-center justify-center py-20">
                    <Image
                        alt="Placeholder Order"
                        src="/images/dashboard/placeholder-order.png"
                        className="w-96"
                        width={384}
                        height={384}
                    />
                </div>
            )}
        </div>
    )
}
