'use client'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'iconsax-react'
import { useRouter } from 'next/navigation'
import { getVariantBadgeClassName } from '../../_utils/variantUtils'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import DeliveryProofModal, {
    DeliveryProofData,
} from '../shared/DeliveryProofModal'

interface OrderHeaderProps {
    orderId: string
    statusBadges: {
        text: string
        variant?: string
    }[]
    estimatedDelivery: string
    orderDate: string
    isDelivered?: boolean
    deliveryProofData?: DeliveryProofData
}

const OrderHeader = ({
    orderId,
    statusBadges,
    estimatedDelivery,
    orderDate,
    isDelivered = false,
    deliveryProofData,
}: OrderHeaderProps) => {
    const router = useRouter()
    const t = useTranslations()
    const [isDeliveryProofModalOpen, setIsDeliveryProofModalOpen] =
        useState(false)

    const handleBack = () => {
        router.back()
    }

    const handleViewDeliveryProof = () => {
        setIsDeliveryProofModalOpen(true)
    }

    return (
        <div className="mb-5 flex flex-col gap-3">
            {/* Desktop: Original layout (Arrow + ID + Badges inline) */}
            {/* Mobile: Stacked layout (ID, then Badges below) */}
            <div className="flex w-full flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
                {/* Arrow + Order ID */}
                <div className="flex items-center gap-3">
                    {/* Desktop only: Arrow */}
                    <button
                        type="button"
                        className="hidden cursor-pointer lg:block"
                        onClick={handleBack}
                    >
                        <ArrowRight size={25} />
                    </button>
                    <span className="text-base font-bold text-grayscale-950 lg:text-lg">
                        شناسه سفارش:
                    </span>
                    <span className="text-base font-bold text-grayscale-950 lg:text-lg">
                        #{orderId}
                    </span>
                </div>

                {/* Badges - Desktop: inline, Mobile: stacked below */}
                <div className="flex flex-col items-end gap-2">
                   <div className="flex flex-wrap gap-2">
                     {statusBadges.map((badge, index) => (
                        <Badge
                            key={index}
                            className={getVariantBadgeClassName(badge.variant)}
                        >
                            {badge.text}
                        </Badge>
                    ))}
                   </div>
                    {/* Delivery Proof Button - Only show when order is delivered */}
                    {isDelivered && deliveryProofData && (
                        <button
                            type="button"
                            onClick={handleViewDeliveryProof}
                            className="w-fit cursor-pointer text-sm font-medium text-primary-500 hover:text-primary-600 underline"
                        >
                            {t('order-delivery-proof-button')}
                        </button>
                    )}
                </div>
            </div>

            {/* Estimated time and order date - at the end */}
            <div className="flex w-full items-center gap-2">
                <div className="flex items-center gap-2 after:h-[12px] after:w-[1px] after:bg-grayscale-700">
                    <span className="text-xs text-grayscale-700">
                        زمان تقریبی رسیدن:
                    </span>
                    <span className="text-xs text-grayscale-700">
                        {estimatedDelivery}
                    </span>
                </div>
                <div>
                    <span className="text-xs text-grayscale-700">
                        {orderDate}
                    </span>
                </div>
            </div>

            {/* Delivery Proof Modal */}
            {deliveryProofData && (
                <DeliveryProofModal
                    open={isDeliveryProofModalOpen}
                    onClose={() => setIsDeliveryProofModalOpen(false)}
                    data={deliveryProofData}
                />
            )}
        </div>
    )
}

export default OrderHeader
