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

export default function HeaderOrderCard({ ...order }: ResultOrder) {
    const { slug } = useParams()
    return (
        <div
            className={`flex flex-col gap-2 border-b border-grayscale-100 pb-4`}
        >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {order?.status?.type === 1 &&
                    order?.paymentMethod?.handlerName === 'BANK_TRANSFER' ? (
                        <Timer variant="Bold" size="1.5rem" color="#3570DB" />
                    ) : (
                        <MoreCircle
                            variant="Bold"
                            size="1.5rem"
                            color="#3570DB"
                        />
                    )}
                    {slug === 'delivered' && (
                        <TickCircle
                            variant="Bold"
                            size="1.5rem"
                            color="#6DCB23"
                        />
                    )}
                    {slug === 'canceled' && (
                        <CloseCircle
                            variant="Bold"
                            size="1.5rem"
                            color="#DF5D54"
                        />
                    )}
                    {slug === 'returned' && (
                        <InfoCircle
                            variant="Bold"
                            size="1.5rem"
                            color="#E5C60D"
                        />
                    )}
                    <span className="text-lg font-semibold text-[#252525]">
                        {order?.status?.type === 1 &&
                        order?.paymentMethod?.handlerName === 'BANK_TRANSFER'
                            ? 'Awaiting Payment'
                            : 'Current Order'}

                        {slug === 'delivered' && 'Delivered Order'}
                        {slug === 'canceled' && 'Canceled Order'}
                        {slug === 'returned' && 'Returned Order'}
                    </span>
                </div>

                {/* price */}
                <span className="ext-[#252525] text-xl font-bold">
                    $ {order?.cart?.invoice?.total}
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-sm font-medium text-[#888888]">
                    <span>Date: </span>

                    {/* date delivered */}
                    <span className="text-[#252525]">
                        {order?.createdAt &&
                            format(order?.createdAt, 'dd / mm / yyyy')}
                    </span>
                </div>

                <div className="ms-6 text-sm font-medium text-[#888888]">
                    <span>Order Code: </span>

                    {/* code delivered */}
                    <span className="text-[#252525]">{order?.orderCode}</span>
                </div>
            </div>
        </div>
    )
}
