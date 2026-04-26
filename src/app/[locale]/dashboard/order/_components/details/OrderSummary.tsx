import Divider from '@/components/divider'
import ShowPrice from '@/components/showPrice'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { Refunds, ResultOrder } from '@/queries/order/type'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'
import { getVariantBadgeClassName } from '../../_utils/variantUtils'
import { ShowFieldValue } from '../shared'

interface PaymentHistoryItem {
    date: string
    method: string
    amount: FormattedPrice
}

interface OrderSummaryProps {
    orderData: ResultOrder
    paymentHistory?: PaymentHistoryItem[]
    onPaymentDetailsClick?: () => void
    isCOD?: boolean
    isDelivered?: boolean
    refunds?: Refunds
    isRefunded?: boolean
}

const OrderSummary = ({
    orderData,
    paymentHistory,
    onPaymentDetailsClick,
    isCOD = false,
    isDelivered = false,
}: OrderSummaryProps) => {
    const t = useTranslations()

    // Extract values from orderData
    const paymentType =
        orderData.paymentMethod?.name || orderData.paymentType || ''
    const invoice = orderData.cart?.invoice
    const subtotal = invoice?.subTotal || { fixed: null }
    const discount = invoice?.discount || { fixed: null }
    const tax = invoice?.vat || { fixed: null }
    const shipping = invoice?.shipmentAndHandling || { fixed: null }
    const total = invoice?.total || { fixed: null }

    // For COD orders, the due amount should be the total amount
    // For non-COD orders, use the paymentDue from API
    const dueAmount = isCOD
        ? total
        : orderData.paymentDue?.remaining?.paymentDue || { fixed: null }

    // Extract status badge
    const statusBadge = orderData.statuses?.paymentStatusObject
        ? {
              text: orderData.statuses.paymentStatusObject.name || '',
              variant: orderData.statuses.paymentStatusObject.variant,
          }
        : {
              text: '',
              variant: undefined,
          }

    return (
        <Accordion type="single" collapsible defaultValue="order-summary">
            <AccordionItem value="order-summary" className="border-none p-2">
                <AccordionTrigger className="no-underline hover:no-underline">
                    <div className="flex items-center gap-3 text-nowrap">
                        <span className="text-lg font-semibold text-grayscale-950">
                            {t('order-summary')}
                        </span>
                        <Badge
                            className={getVariantBadgeClassName(
                                statusBadge.variant
                            )}
                        >
                            {statusBadge.text}
                        </Badge>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="flex flex-col gap-3 pt-3">
                        <div className="flex w-full flex-col gap-2">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('order-payment-type-label')}
                                </span>
                                <span className="text-sm font-bold text-grayscale-950">
                                    {paymentType}
                                </span>
                            </div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('subtotal')}:
                                </span>
                                <ShowPrice
                                    price={subtotal}
                                    className="text-sm text-grayscale-700"
                                />
                            </div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('discount')}:
                                </span>
                                {/* <ShowPrice
                                    price={discount}
                                    className="text-sm text-grayscale-700"
                                /> */}
                                <ShowFieldValue
                                    fieldValue={
                                        discount?.fixed?.value != 0 ? (
                                            <div className="flex gap-1 text-sm">
                                                <span>
                                                    {
                                                        discount?.fixed
                                                            ?.currency?.symbol
                                                    }
                                                </span>
                                                <span>
                                                    {
                                                        -Number(
                                                            discount?.fixed
                                                                ?.value || 0
                                                        ).toLocaleString()
                                                    }
                                                </span>
                                            </div>
                                        ) : (
                                            0
                                        )
                                    }
                                />
                            </div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('vat')}:
                                </span>
                                <ShowPrice
                                    price={tax}
                                    className="text-sm text-grayscale-700"
                                />
                            </div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('shipping')}:
                                </span>
                                <ShowPrice
                                    price={shipping}
                                    className="text-sm text-grayscale-700"
                                />
                            </div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm font-bold text-grayscale-950">
                                    {t('total')}:
                                </span>
                                <ShowPrice
                                    price={total}
                                    className="text-sm font-bold text-grayscale-950"
                                />
                            </div>
                        </div>
                        <Divider />
                        <div className="my-3 flex flex-col gap-5">
                            {/* Payment History - Only show for non-COD orders with amount > 0 */}
                            {!isCOD &&
                                paymentHistory
                                    ?.filter(
                                        (payment) =>
                                            Number(
                                                payment.amount?.fixed?.value
                                            ) > 0
                                    )
                                    ?.map((payment, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-row items-center justify-between"
                                        >
                                            <span className="text-sm text-grayscale-700">
                                                {payment.date} —{' '}
                                                {t('order-payment-via')}{' '}
                                                {payment.method}
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={
                                                        onPaymentDetailsClick
                                                    }
                                                    className="text-sm font-semibold text-primary-600 underline"
                                                >
                                                    {t('details')}
                                                </button>
                                                <ShowPrice
                                                    price={payment.amount}
                                                    className="text-sm text-grayscale-700"
                                                />
                                            </div>
                                        </div>
                                    ))}
                            {/* Payment Due - Show 0 for delivered orders */}
                            <div className="flex flex-row items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    {t('order-payment-due-label')}
                                </span>
                                <ShowPrice
                                    price={
                                        isDelivered
                                            ? {
                                                  fixed: {
                                                      value: 0,
                                                      currency: dueAmount?.fixed
                                                          ?.currency || {
                                                          name: '',
                                                          symbol: '',
                                                      },
                                                  },
                                              }
                                            : dueAmount
                                    }
                                    className={cn(
                                        'text-sm font-bold',
                                        isDelivered ||
                                            Number(dueAmount?.fixed?.value) ===
                                                0
                                            ? 'text-success-500'
                                            : 'text-error-500'
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default OrderSummary
