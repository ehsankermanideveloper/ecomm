'use client'
import ShowPrice from '@/components/showPrice'
import { OrderStatusTypeEnum, ResultOrder } from '@/queries/order/type'
import { format } from 'date-fns'
import {
    CloseCircle,
    InfoCircle,
    MoreCircle,
    TickCircle,
    Timer,
} from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import CreateStripePaymentLink from '../createPaymentLink/CreateStripePaymentLink'
import ShowDateAndTime from '@/components/ShowDateAndTime'

export default function HeaderOrderCard(order: ResultOrder) {
    const t = useTranslations()
    const { slug, type } = useParams()

    const createOrderStatusMaterial = (type: OrderStatusTypeEnum) => {
        // if()
        switch (type) {
            case OrderStatusTypeEnum.CANCELLED:
                return {
                    icon: CloseCircle,
                    color: '#DF5D54',
                    label: t('order-canceled'),
                }
            case OrderStatusTypeEnum.RETURNED:
                return {
                    icon: CloseCircle,
                    color: '#DF5D54',
                    label: t('order-returned'),
                }
            case OrderStatusTypeEnum.DELIVERED:
                return {
                    icon: TickCircle,
                    color: '#6DCB23',
                    label: t('order-delivered'),
                }
            case OrderStatusTypeEnum.PROCESSING:
                return {
                    icon: MoreCircle,
                    color: '#3570DB',
                    label: t('order-current'),
                }
            case OrderStatusTypeEnum.PENDING:
                return {
                    icon: Timer,
                    color: '#3570DB',
                    label: t('payment-awaiting'),
                }
            case OrderStatusTypeEnum.DELIVERED_TO_WAREHOUSE:
                return {
                    icon: Timer,
                    color: '#3570DB',
                    label: t('payment-awaiting'),
                }
            default:
                return {
                    icon: MoreCircle,
                    color: '#3570DB',
                    label: t('order-current'),
                }
        }
    }

    const {
        color,
        icon: StatusIcon,
        label,
    } = createOrderStatusMaterial(order?.status?.type)

    return (
        <div className="flex flex-col gap-2 border-b border-grayscale-100 pb-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <StatusIcon variant="Bold" size="1.5rem" color={color} />
                    <span className="font-semibold text-[#252525] lg:text-lg">
                        {order?.status?.type === 1 &&
                        order?.paymentMethod?.handlerName === 'BANK_TRANSFER' &&
                        order?.paymentStatus === 'PENDING_VERIFICATION'
                            ? t('pending-verification')
                            : order?.paymentMethod?.handlerName ===
                                'BANK_TRANSFER'
                              ? t('payment-awaiting')
                              : label}
                    </span>
                    {type !== 'CANCELLED' &&
                        order?.paymentMethod?.handlerName === 'STRIPE' &&
                        order?.paymentStatus !== 'PAID' && (
                            <CreateStripePaymentLink
                                orderCode={order?.orderCode}
                            />
                        )}
                </div>

                {/* price */}
                <span className="font-bold text-[#252525] lg:text-xl">
                    <ShowPrice
                        price={{ fixed: order?.cart?.invoice?.total?.fixed }}
                    />
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-xs font-medium text-[#888888] lg:text-sm">
                    <span>{t('date')}: </span>

                    <ShowDateAndTime
                        className="text-[#252525]"
                        date={order?.createdAt}
                        showDate
                    />
                </div>

                <div className="ms-6 text-sm font-medium text-[#888888]">
                    <span>{t('order-code')}: </span>
                    <span className="text-[#252525]">{order.orderCode}</span>
                </div>
            </div>
        </div>
    )
}
