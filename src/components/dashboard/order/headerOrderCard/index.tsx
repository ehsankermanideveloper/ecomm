'use client'
import { ResultOrder } from '@/queries/order/type'
import { format } from 'date-fns'
import {
    CloseCircle,
    InfoCircle,
    MoreCircle,
    TickCircle,
    Timer,
} from 'iconsax-react'
import { useParams } from 'next/navigation'

const statusIcons = {
    awaitingPayment: {
        icon: Timer,
        color: '#3570DB',
        label: 'Awaiting Payment',
    },
    current: { icon: MoreCircle, color: '#3570DB', label: 'Current' },
    delivered: { icon: TickCircle, color: '#6DCB23', label: 'Delivered Order' },
    canceled: { icon: CloseCircle, color: '#DF5D54', label: 'Canceled Order' },
    returned: { icon: InfoCircle, color: '#E5C60D', label: 'Returned Order' },
}

export default function HeaderOrderCard({ ...order }: ResultOrder) {
    const { slug } = useParams()
    const {
        icon: StatusIcon,
        color,
        label,
    } = statusIcons[String(slug) as keyof typeof statusIcons] || {
        icon: MoreCircle,
        color: '#3570DB',
        label: 'Current Order',
    }

    return (
        <div className="flex flex-col gap-2 border-b border-grayscale-100 pb-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <StatusIcon variant="Bold" size="1.5rem" color={color} />
                    <span className="text-lg font-semibold text-[#252525]">
                        {order?.status?.type === 1 &&
                        order?.paymentMethod?.handlerName === 'BANK_TRANSFER'
                            ? 'Awaiting Payment'
                            : label}
                    </span>
                </div>

                {/* price */}
                <span className="text-xl font-bold text-[#252525]">
                    $ {order?.cart?.invoice?.total?.fixed?.value}
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-sm font-medium text-[#888888]">
                    <span>Date: </span>
                    <span className="text-[#252525]">
                        {order?.createdAt &&
                            format(order.createdAt, 'dd / MM / yyyy')}
                    </span>
                </div>

                <div className="ms-6 text-sm font-medium text-[#888888]">
                    <span>Order Code: </span>
                    <span className="text-[#252525]">{order?.orderCode}</span>
                </div>
            </div>
        </div>
    )
}
