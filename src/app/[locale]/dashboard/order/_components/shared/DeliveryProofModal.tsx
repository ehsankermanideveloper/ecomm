'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Badge } from '@/components/ui/badge'
import { TruckTick } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import useResponsive from '@/lib/useResponsive'
import { useMemo, useRef } from 'react'
import { formatDateTimeStandard } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useReactToPrint } from 'react-to-print'

// ============================================================================
// Types (matches API: GET /v1/orders/proof-of-delivery/:orderCode)
// ============================================================================

export interface DeliveryProofData {
    deliveredTo: string
    deliveryLabel: string
    orderCode: string
    service: string
    trackingNumber: string
    weight: number
    weightUnit: string
    deliveredAt: string
    proofImage?: string
}

interface DeliveryProofModalProps {
    open: boolean
    onClose: () => void
    data: DeliveryProofData | null | undefined
    isLoading?: boolean
}

// ============================================================================
// Component
// ============================================================================

const DeliveryProofModal = ({
    open,
    onClose,
    data,
    isLoading = false,
}: DeliveryProofModalProps) => {
    const t = useTranslations()
    const { isDesktop: responsiveIsDesktop } = useResponsive()
    const locale = useLocale()

    const isDesktop = useMemo(() => responsiveIsDesktop, [responsiveIsDesktop])

    const weightDisplay =
        data != null ? `${data.weight} ${data.weightUnit || 'kg'}` : ''

    const infoItems = data
        ? [
              {
                  key: t('order-delivery-proof-order-id'),
                  value: `#${data.orderCode}`,
              },

              {
                  key: t('order-delivery-proof-delivery-date'),
                  value: formatDateTimeStandard(data.deliveredAt, locale),
              },
              {
                  key: t('order-delivery-proof-deliver-to'),
                  value: data.deliveredTo,
              },
              {
                  key: t('order-delivery-proof-tracking-number'),
                  value: data.trackingNumber,
              },
              {
                  key: t('order-delivery-proof-shipping-service'),
                  value: data.service,
              },
              {
                  key: t('order-delivery-proof-weight'),
                  value: weightDisplay,
              },
          ]
        : []

        const contentRef = useRef<HTMLDivElement>(null);
        const reactToPrintFn = useReactToPrint({
          contentRef,
          pageStyle: `
                 
                  body {direction: rtl;text-align: right; border:1px solid rgb(152 162 179); border-radius:12px; padding:2rem;}
                  `,
        });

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
                <>
                <div className="flex flex-col gap-4" ref={contentRef}>
                    {isLoading ? (
                        <div className="flex min-h-[120px] items-center justify-center text-grayscale-500">
                            {t('loading')}
                        </div>
                    ) : !data ? (
                        <div className="flex min-h-[120px] items-center justify-center text-grayscale-500">
                            {t('order-delivery-proof-no-data')}
                        </div>
                    ) : (
                        <>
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
                                {infoItems.length > 0 && (
                                    <div className="flex items-center gap-[10px]">
                                        <span className="text-sm font-semibold text-grayscale-600">
                                            {infoItems[0].key}:
                                        </span>
                                        <span className="text-lg font-semibold text-primary-600">
                                            {infoItems[0].value}
                                        </span>
                                    </div>
                                )}

                                {/* Delivery Status with Badge */}
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-grayscale-600">
                                        {t(
                                            'order-delivery-proof-delivery-status'
                                        )}
                                        :
                                    </span>
                                    <Badge className="rounded border border-success-200 bg-success-50 text-success-600 hover:bg-success-100">
                                        {data.deliveryLabel}
                                    </Badge>
                                </div>

                                {/* Remaining items */}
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
                   loading="lazy"
                                            src={data.proofImage}
                                            alt={t(
                                                'order-delivery-proof-image-alt'
                                            )}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
                    <div className='mt-6'>
                        <Button variant={'secondary'} onClick={()=>reactToPrintFn()}>
                           {t("order-delivery-proof-print-delivery-receipt")}
                        </Button>
                    </div>
                </>
            )}
        </ResponsiveModal>
    )
}

export default DeliveryProofModal
