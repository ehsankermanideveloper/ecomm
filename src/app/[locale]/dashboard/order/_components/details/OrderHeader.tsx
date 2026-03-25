'use client'
import { Badge } from '@/components/ui/badge'
import useDir from '@/hooks/useDir'
import { ArrowLeft, ArrowRight } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { getVariantBadgeClassName } from '../../_utils/variantUtils'
import DeliveryProofModal from '../shared/DeliveryProofModal'
import { useOrderDetailsDelivery } from '@/queries/order/useOrderDetails'

interface OrderHeaderProps {
    orderId: string
    statusBadges: {
        text: string
        variant?: string
    }[]
    estimatedDelivery: string
    orderDate: string
    isDelivered?: boolean
}

const OrderHeader = ({
    orderId,
    statusBadges,
    estimatedDelivery,
    orderDate,
    isDelivered = false,
}: OrderHeaderProps) => {
    const router = useRouter()
    const t = useTranslations()
    const dir = useDir()
    const [shouldFetchDeliveryProof, setShouldFetchDeliveryProof] =
        useState(false)
    const deliveryDetail = useOrderDetailsDelivery(orderId, {
        enabled: isDelivered && shouldFetchDeliveryProof,
    })
    const [isDeliveryProofModalOpen, setIsDeliveryProofModalOpen] =
        useState(false)

    const handleBack = () => {
        router.back()
    }

    const handleViewDeliveryProof = () => {
        setShouldFetchDeliveryProof(true)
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
                         {dir === 'rtl' ? (
                        <ArrowRight size={24} className="text-gray-900" />
                    ) : (
                        <ArrowLeft size={24} className="text-gray-900" />
                    )}
                    </button>
                    <span className="text-base font-bold text-grayscale-950 lg:text-lg">
                        {t('order-order-id-label')}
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
                                className={getVariantBadgeClassName(
                                    badge.variant
                                )}
                            >
                                {badge.text}
                            </Badge>
                        ))}
                    </div>
                    {/* Delivery Proof Button - Only show when order is delivered */}
                    {isDelivered && (
                        <button
                            type="button"
                            onClick={handleViewDeliveryProof}
                            className="w-fit cursor-pointer text-sm font-medium text-primary-500 underline hover:text-primary-600"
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
                        {t('order-estimated-delivery-time')}
                    </span>
                    <span className="text-xs text-grayscale-700">
                        {estimatedDelivery}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-grayscale-700">
                        {t('order-order-date-label')}
                    </span>
                    <span className="text-xs text-grayscale-700">{orderDate}</span>
                </div>
            </div>

            {/* Delivery Proof Modal - uses API data when opened */}
            {isDelivered && (
                <DeliveryProofModal
                    open={isDeliveryProofModalOpen}
                    onClose={() => setIsDeliveryProofModalOpen(false)}
                    data={deliveryDetail.result}
                    isLoading={deliveryDetail.loading}
                />
            )}
        </div>
    )
}

export default OrderHeader
