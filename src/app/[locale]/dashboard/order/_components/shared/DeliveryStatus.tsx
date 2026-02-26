import { Badge } from '@/components/ui/badge'
import { OrderStatusObject } from '@/queries/order/type'
import { OrderTabEnum } from '@/queries/order/useOrderCount'
import { useTranslations } from 'next-intl'
import { formatDateToPersian } from '@/lib/formatDate'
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
        orderStatusObject?: OrderStatusObject
    }
    orderTab?: OrderTabEnum
}

const DeliveryStatus = ({ cart, statuses, orderTab }: DeliveryStatusProps) => {
    const t = useTranslations()

    // Get styles based on variant from API
    const deliveryStatus = getVariantStyles(
        statuses?.orderStatusObject?.variant
    )

    // Get status label from API
    const statusLabel = statuses?.orderStatusObject?.name

    // Format estimated delivery date
    const getEstimatedDeliveryDate = () => {
        const dateToUse = cart?.scheduleDate
        if (dateToUse) {
            return formatDateToPersian(dateToUse)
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
            <Badge
                className={`justify-center ${deliveryStatus.className} ${deliveryStatus.bgClass} ${deliveryStatus.borderClass}`}
            >
                {statusLabel}
            </Badge>
        </div>
    )
}

export default DeliveryStatus
