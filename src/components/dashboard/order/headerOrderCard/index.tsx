'use client'
import { format } from 'date-fns'
import { CloseCircle, InfoCircle, MoreCircle, TickCircle } from 'iconsax-react'
import { useParams } from 'next/navigation'

type Props = {
    price?: number
    createdAt?: string
    transactionCode?: string
}

export default function HeaderOrderCard({
    price,
    createdAt,
    transactionCode,
}: Props) {
    const { slug, code } = useParams()
    return (
        <div
            className={`flex flex-col gap-2 border-b border-grayscale-100 pb-4`}
        >
            <div className="flex items-center justify-between">
                <div className="flex gap-2">
                    {slug === 'current' && (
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
                        {slug === 'current' && 'Current Order'}
                        {slug === 'delivered' && 'Delivered Order'}
                        {slug === 'canceled' && 'Canceled Order'}
                        {slug === 'returned' && 'Returned Order'}
                    </span>
                </div>

                {/* price */}
                <span className="ext-[#252525] text-xl font-bold">
                    $ {price}
                </span>
            </div>

            <div className="flex items-center">
                <div className="text-sm font-medium text-[#888888]">
                    <span>Date: </span>

                    {/* date delivered */}
                    <span className="text-[#252525]">
                        {createdAt && format(createdAt, 'dd / mm / yyyy')}
                    </span>
                </div>

                <div className="ms-6 text-sm font-medium text-[#888888]">
                    <span>Order Code: </span>

                    {/* code delivered */}
                    <span className="text-[#252525]">{transactionCode}</span>
                </div>
            </div>
        </div>
    )
}
