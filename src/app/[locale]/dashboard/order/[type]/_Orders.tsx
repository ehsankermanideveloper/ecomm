'use client'
import CardOrder from '@/components/cards/CardOrder/CardOrderOnList'
import CardOrderReturned from '@/components/dashboard/order/returned'
import useLoading from '@/hooks/useLoading'
import useOrderList, { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'

export default function Orders() {
    const { type } = useParams()
    const router = useRouter()
    const t = useTranslations()
    const { setLoading } = useLoading()

    const { orders } = useOrderList(type as string)

    useEffect(() => {
        if (orders?.isLoading) setLoading(orders?.isLoading)
        else setLoading(false)
    }, [orders?.isLoading])

    return (
        <div className="mt-7 flex flex-col gap-6">
            {orders?.data?.pages?.map((page, index) =>
                page?.pagination?.total === 0 ? (
                    <div
                        key={index}
                        className="flex flex-1 flex-col items-center justify-center gap-4 py-20"
                    >
                        <Image
                            alt="Placeholder Order"
                            src="/images/dashboard/placeholder-order.svg"
                            width={250}
                            height={200}
                        />
                        <p className="text-2xl font-semibold text-grayscale-950">
                            {t('no-orders')}
                        </p>
                        <p className="max-w-[414px] text-center text-sm font-medium text-grayscale-700">
                            {t('no-orders-description')}
                        </p>
                        <Button
                            type="button"
                            className="rounded-lg px-4 py-2.5"
                            onClick={() => router.push('/search')}
                        >
                            {t('shop-now')}
                        </Button>
                    </div>
                ) : (
                    page?.result?.map((item) =>
                        type === OrderTabEnum.RETURNED ? (
                            <CardOrderReturned key={item.id} {...item} />
                        ) : (
                            <CardOrder key={item?.id} {...item}  />
                        )
                    )
                )
            )}
        </div>
    )
}
