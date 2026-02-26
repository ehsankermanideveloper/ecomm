'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { TruckTick } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import useResponsive from '@/lib/useResponsive'
import { useMemo } from 'react'

// ============================================================================
// Types
// ============================================================================

export interface DeliveryProofData {
    orderId: string
    deliveryStatus: string
    deliveryDate: string
    recipientName: string
    trackingNumber: string
    shippingService: string
    weight: string
    proofImage?: string
}

interface DeliveryProofModalProps {
    open: boolean
    onClose: () => void
    data: DeliveryProofData
}

// ============================================================================
// Component
// ============================================================================

const DeliveryProofModal = ({
    open,
    onClose,
    data,
}: DeliveryProofModalProps) => {
    const t = useTranslations()
    const { isDesktop: responsiveIsDesktop } = useResponsive()

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    // Key-value pairs for display (excluding delivery status which is shown as badge)
    const infoItems = [
        { key: t('order-delivery-proof-order-id'), value: `#${data.orderId}` },
        {
            key: t('order-delivery-proof-delivery-date'),
            value: data.deliveryDate,
        },
        {
            key: t('order-delivery-proof-recipient-name'),
            value: data.recipientName,
        },
        {
            key: t('order-delivery-proof-tracking-number'),
            value: data.trackingNumber,
        },
        {
            key: t('order-delivery-proof-shipping-service'),
            value: data.shippingService,
        },
        { key: t('order-delivery-proof-weight'), value: data.weight },
    ]

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            modalName={isDesktop ? undefined : t('order-delivery-proof-title')}
            desktopWidth="max-w-[480px]"
            desktopHeight="max-h-[85vh]"
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) => (
                <div className="flex flex-col gap-4 p-4">
                    {/* Desktop: Header with Icon */}
                    {isDesktop && (
                        <div className="mb-2 flex flex-col gap-3">
                            <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-500">
                                <TruckTick size={24} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-xl font-semibold text-grayscale-950">
                                    {t('order-delivery-proof-title')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Info Items */}
                    <div className="flex flex-col gap-3">
                        {/* First item: Order ID */}
                        <div className="flex items-center gap-[10px]">
                            <span className="text-sm font-semibold text-grayscale-600">
                                {infoItems[0].key}:
                            </span>
                            <span className="text-lg font-semibold text-primary-600">
                                {infoItems[0].value}
                            </span>
                        </div>

                        {/* Delivery Status with Badge */}
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold text-grayscale-600">
                                {t('order-delivery-proof-delivery-status')}:
                            </span>
                            <Badge className="bg-success-50 text-success-600 border border-success-200 hover:bg-success-100 rounded">
                                {data.deliveryStatus}
                            </Badge>
                        </div>

                        {/* Remaining items: Key and Value with max space between */}
                        {infoItems.slice(1).map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between"
                            >
                                <span className="text-sm font-semibold text-grayscale-600">
                                    {item.key}:
                                </span>
                                <span className="text-sm font-semibold text-grayscale-950">
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Proof Image Section */}
                    {data.proofImage && (
                        <div className="mt-2 flex flex-col gap-2">
                            <p className="text-sm font-semibold text-grayscale-600">
                                {t('order-delivery-proof-image-title')}
                            </p>
                            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                                <Image
                                    src={data.proofImage}
                                    alt={t('order-delivery-proof-image-alt')}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </ResponsiveModal>
    )
}

export default DeliveryProofModal
