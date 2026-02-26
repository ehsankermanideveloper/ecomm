'use client'
import { Link } from '@/navigation'
import useOrderCount, { OrderTabEnum } from '@/queries/order/useOrderCount'
import { BoxTick, Convert3DCube } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { Fragment, ReactNode } from 'react'

export default function OrderDashboard() {
    const t = useTranslations()
    const { orderCounts } = useOrderCount()

    const cards = [
        {
            name: t('order-progress'),
            color: '#417FE6',
            count:
                orderCounts?.data?.result?.filter(
                    (item) => item.type === OrderTabEnum.PENDING
                )?.[0]?.count ?? 0,
            icon: <Convert3DCube size="3rem" variant="Outline" />,
        },
        {
            name: t('order-delivered'),
            color: '#7CCE56',
            count:
                orderCounts?.data?.result?.filter(
                    (item) => item.type === OrderTabEnum.DELIVERED
                )?.[0]?.count ?? 0,
            icon: <BoxTick size="3rem" variant="Outline" />,
        },
        {
            name: t('order-canceled'),
            color: '#FF4747',
            count:
                orderCounts?.data?.result?.filter(
                    (item) => item.type === OrderTabEnum.CANCELLED
                )?.[0]?.count ?? 0,
            icon: <BoxTick size="3rem" variant="Outline" />,
        },
    ]

    return (
        <div className="bg-white p-6 lg:rounded-2xl">
            <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold text-[#252525] underline underline-offset-8">
                    {t('order-my')}
                </p>

                <Link
                    href={'/dashboard/order'}
                    className="font-semibold text-primary-600 underline underline-offset-2"
                >
                    {t('show-all')}
                </Link>
            </div>

            <div className="mt-6 flex justify-between">
                {cards.map(
                    (card, index) =>
                        card.count !== null && (
                            <Fragment key={index}>
                                {index > 0 && (
                                    <div className="h-36 w-0.5 bg-[#E7E7E7] lg:h-20" />
                                )}
                                <Card {...card} />
                            </Fragment>
                        )
                )}
            </div>
        </div>
    )
}

type CardProps = {
    color: string
    count: string | number
    icon: ReactNode
    name: string
}
function Card({ color, count, icon, name }: CardProps) {
    const t = useTranslations()
    return (
        <div className="flex flex-col items-center justify-between gap-3 lg:flex-row">
            <div
                className="flex aspect-square w-20 items-center justify-center rounded-2xl text-white"
                style={{
                    backgroundColor: color,
                    boxShadow: `0px 4px 24px 0px ${color}40`,
                }}
            >
                {icon}
            </div>

            <div className="flex flex-col items-center gap-1 lg:items-start">
                <p className="text-lg font-semibold text-[#252525] lg:text-2xl">
                    {count} {t('order')}
                </p>

                <p className="text-xs font-medium text-[#888] lg:text-base">
                    {name}
                </p>
            </div>
        </div>
    )
}
