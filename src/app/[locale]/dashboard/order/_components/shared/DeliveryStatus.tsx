import { Badge } from '@/components/ui/badge'
import { formatDateStandard } from '@/lib/utils'
import { PaymentStatusObject } from '@/queries/order/type'
import { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useLocale, useTranslations } from 'next-intl'
import { getVariantStyles } from '../../_utils/variantUtils'

interface DeliveryStatusProps {
    shippedAt?: string | null
    cart?: {
        scheduleDate?: string | null
    }
    status?: {
        type: number
        title: string
    }
    statuses?: {
        paymentStatusObject?: PaymentStatusObject
    }
    orderTab?: OrderTabEnum
}

const DeliveryStatus = ({ cart, statuses, orderTab }: DeliveryStatusProps) => {
    const t = useTranslations()
    const locale = useLocale()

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
        <div className="flex w-full items-center justify-end gap-2">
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
            {statusLabel && (
                <Badge
                    className={`justify-center ${deliveryStatus.className} ${deliveryStatus.bgClass} ${deliveryStatus.borderClass}`}
                >
                    {statusLabel}
                </Badge>
            )}
        </div>
    )
}

export default DeliveryStatus
