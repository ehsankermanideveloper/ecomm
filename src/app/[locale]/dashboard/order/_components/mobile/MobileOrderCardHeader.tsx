'use client'
import { Badge } from '@/components/ui/badge'
import { formatDateStandard } from '@/lib/utils'
import useDir from '@/hooks/useDir'
import { ResultOrder } from '@/queries/order/type'
import { OrderTabEnum } from '@/queries/order/useOrderCount'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import { getVariantStyles } from '../../_utils/variantUtils'

interface MobileOrderCardHeaderProps extends ResultOrder {}

/**
 * MobileOrderCardHeader - Header of the mobile order card
 * Shows order number and total amount with a directional chevron at the end (RTL: ArrowLeft2, LTR: ArrowRight2)
 * Also displays estimated delivery time and status badges below
 */
const MobileOrderCardHeader = (props: MobileOrderCardHeaderProps) => {
    const { orderCode, cart, statuses, orderTab } = props
    const t = useTranslations()
    const locale = useLocale()
    const dir = useDir()

    // Get styles based on variant from API
    const deliveryStatus = getVariantStyles(
        statuses?.paymentStatusObject?.variant
    )

    // Get status label from API
    const statusLabel = statuses?.paymentStatusObject?.name

    // Format estimated delivery date by locale: fa/ps → 1404/05/21, en → 2026/06/21
    const getEstimatedDeliveryDate = () => {
        const dateToUse = cart?.scheduleDate
        if (dateToUse) {
            return formatDateStandard(dateToUse, locale)
        }
        return t('date-unknown')
    }

    // Hide estimated delivery time for cancelled orders
    const isCancelled = orderTab === OrderTabEnum.CANCELLED

    return (
        <div className="flex flex-col gap-2">
            {/* Header row with order number and ArrowLeft */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm text-grayscale-950">
                        {t('order-order-number-label')}
                    </span>
                    <span className="text-sm font-semibold text-grayscale-950">
                        #{orderCode}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    {dir === 'rtl' ? (
                        <ArrowLeft2
                            className="cursor-pointer text-grayscale-950"
                            size={20}
                        />
                    ) : (
                        <ArrowRight2
                            className="cursor-pointer text-grayscale-950"
                            size={20}
                        />
                    )}
                </div>
            </div>

            {/* Badges row with estimated delivery time and status */}
            <div className="flex w-full items-center gap-8">
                <Badge
                    className={`justify-center ${deliveryStatus.className} ${deliveryStatus.bgClass} ${deliveryStatus.borderClass}`}
                >
                    {statusLabel}
                </Badge>
                {!isCancelled && (
                    <div className="flex items-center gap-1 rounded-md bg-grayscale-50 p-1">
                        <span className="text-xs text-grayscale-700">
                            {t('order-estimated-delivery-time')}
                        </span>
                        <span
                            className="text-xs text-grayscale-700"
                            style={{ direction: 'ltr' }}
                        >
                            {getEstimatedDeliveryDate()}
                        </span>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MobileOrderCardHeader
