'use client'
import ProgressBar from '@/components/progress/bar'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { ResultOrder, ResultOrderDetails } from '@/queries/order/type'
import { OrderTabEnum } from '@/queries/order/useOrderCount'

import { TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'

type Props = {
    order?: ResultOrder | ResultOrderDetails
    cart?: ResultOrder['cart']
}

export default function CardOrderShipping({ order, cart }: Props) {
    const t = useTranslations()

    const orderTab = order?.orderTab

    const statusMap = (type?: OrderTabEnum) => {
        switch (type) {
            case OrderTabEnum.CANCELLED:
                return {
                    color: '#EF233C',
                    name: t('canceled'),
                    next: '',
                    percent: 100,
                }

            case OrderTabEnum.PENDING:
                return {
                    color: '#3C44FF',
                    name: t('processing'),
                    next: t('delivered-customer'),
                    percent: 50,
                }

            case OrderTabEnum.RETURNED:
                return {
                    color: '#EF233C',
                    name: t('returned'),
                    next: '',
                    percent: 100,
                }

            case OrderTabEnum.DELIVERED:
                return {
                    color: '#108b62',
                    name: t('delivered-customer'),
                    next: '',
                    percent: 100,
                }

            case OrderTabEnum.PAYMENT_PENDING:
                return {
                    color: '#3C44FF',
                    name: t('payment-awaiting'),
                    next: t('processing'),
                    percent: 15,
                }

            default:
                return {
                    color: '#3C44FF',
                    name: t('order-placed'),
                    next: t('processing'),
                    percent: 15,
                }
        }
    }

    const { color, name, next, percent } = statusMap(orderTab)

    return (
        <div className="mt-5 grid w-full grid-cols-12 items-start justify-between">
            <div className="col-span-12 flex flex-col gap-1 lg:col-span-6">
                <div className="flex flex-row items-center gap-1 font-bold text-[#252525]">
                    <TruckFast size="1.5rem" variant="Outline" />
                    <span>{t('shipping')}: </span>
                    <span className="font-semibold text-[#FF334C]">
                        {cart?.shipmentMethod?.title}
                    </span>
                </div>
                {name}
                <div className="hidden flex-row items-start text-[#888888]">
                    {t('deliver-in')}:
                    {order?.deliveredAt && (
                        <ShowDateAndTime
                            className="ms-1 text-[#252525]"
                            showDate
                            date={order?.deliveredAt}
                        />
                    )}
                </div>
            </div>

            <div className="col-span-12 flex w-full flex-col gap-1.5 rounded-md bg-blue-50 p-5 lg:col-span-6 lg:bg-white">
                <div className="flex items-center text-xs font-semibold">
                    <span style={{ color }}>{name}</span>
                    {next && (
                        <>
                            <span className="ms-auto text-[#888]">
                                {t('step-next')}:
                            </span>
                            <span className="ms-1 text-[#070707]">{next}</span>
                        </>
                    )}
                </div>

                {/* <Progress value={33} /> */}

                <ProgressBar
                    color={color}
                    percent={percent}
                    classNameBar="h-2"
                />
            </div>
        </div>
    )
}
