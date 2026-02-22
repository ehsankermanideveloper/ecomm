import ShowPrice from '@/components/showPrice'
import { FormattedPrice } from '@/queries/types'
import { Refunds } from '@/queries/order/type'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import Divider from '@/components/divider'

interface RefundDetailsProps {
    refunds: Refunds
}

const RefundDetails = ({ refunds }: RefundDetailsProps) => {
    // Check if refunds exist
    if (!refunds) return null

    // Get currency from refunds
    const currency = refunds.currency || {
        name: '',
        symbol: '',
    }

    // Build formatted price helper
    const buildFormattedPrice = (value: number): FormattedPrice => ({
        fixed: {
            value,
            currency,
        },
    })

    // Build amounts
    const refundableAmount = buildFormattedPrice(refunds.amount || 0)
    const orderPaidAmount = buildFormattedPrice(refunds.orderPaidAmount || 0)
    const issuedRefundAmount = buildFormattedPrice(refunds.issuedRefund || 0)

    // Check if deductions exist
    const hasDeductions =
        refunds.deductions &&
        (refunds.deductions.restockingFee ||
            refunds.deductions.shippingAndHandling ||
            (refunds.deductions.customDeductions &&
                refunds.deductions.customDeductions.length > 0))

    // Calculate total deductions
    const calculateTotalDeductions = (): number => {
        if (!refunds.deductions) return 0

        let total = 0

        if (refunds.deductions.restockingFee?.amount) {
            total += refunds.deductions.restockingFee.amount
        }

        if (refunds.deductions.shippingAndHandling?.amount) {
            total += refunds.deductions.shippingAndHandling.amount
        }

        if (refunds.deductions.customDeductions) {
            refunds.deductions.customDeductions.forEach((deduction) => {
                total += deduction.amount || 0
            })
        }

        return total
    }

    const totalDeductions = calculateTotalDeductions()
    const totalDeductionsPrice = buildFormattedPrice(totalDeductions)

    // Get refund method text
    const getRefundMethodText = (method: string) => {
        switch (method) {
            case 'bank_transfer':
                return 'انتقال بانکی'
            default:
                return method
        }
    }

    // Format date
    const formatDate = (dateString: string) => {
        if (!dateString) return ''
        return dateString.split('T')[0]
    }

    // Check if refund type is full
    const isFullRefund = refunds.type === 'full'

    return (
        <Accordion type="single" collapsible defaultValue="refund-details">
            <AccordionItem value="refund-details" className="border-none p-2">
                <AccordionTrigger className="no-underline hover:no-underline">
                    <span className="text-lg font-semibold text-grayscale-950">
                        جزئیات بازپرداخت
                    </span>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="flex flex-col gap-3 pt-3">
                        <div className="flex w-full flex-col gap-2">
                            {/* بازپرداخت از طریق - Always show */}
                            <div className="mb-3 flex items-center justify-between">
                                <span className="text-sm text-grayscale-700">
                                    بازپرداخت از طریق:
                                </span>
                                <span className="text-sm font-bold text-grayscale-950">
                                    {getRefundMethodText(refunds.method)}
                                </span>
                            </div>

                            {/* Full Refund - Only show refundable amount */}
                            {isFullRefund ? (
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-sm font-bold text-grayscale-950">
                                        مبلغ قابل بازپرداخت:
                                    </span>
                                    <ShowPrice
                                        price={refundableAmount}
                                        className="text-sm font-bold text-grayscale-950"
                                    />
                                </div>
                            ) : (
                                <>
                                    {/* Partial Refund - Show all details */}
                                    {/* مبلغ پرداخت شده */}
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm text-grayscale-700">
                                            مبلغ پرداخت شده:
                                        </span>
                                        <ShowPrice
                                            price={orderPaidAmount}
                                            className="text-sm text-grayscale-700"
                                        />
                                    </div>

                                    {/* کسورات */}
                                    {hasDeductions && (
                                        <>
                                            <div className="mb-3 flex items-center justify-between">
                                                <span className="text-sm text-grayscale-700">
                                                    کسورات:
                                                </span>
                                                <ShowPrice
                                                    price={totalDeductionsPrice}
                                                    className="text-sm text-error-600"
                                                />
                                            </div>
                                            <Divider />
                                        </>
                                    )}

                                    {/* مبلغ بازپرداخت شده */}
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm text-grayscale-700">
                                            مبلغ بازپرداخت شده:
                                        </span>
                                        <ShowPrice
                                            price={issuedRefundAmount}
                                            className="text-sm text-grayscale-700"
                                        />
                                    </div>

                                    {/* مبلغ قابل بازپرداخت */}
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm font-bold text-grayscale-950">
                                            مبلغ قابل بازپرداخت:
                                        </span>
                                        <ShowPrice
                                            price={refundableAmount}
                                            className="text-sm font-bold text-grayscale-950"
                                        />
                                    </div>
                                </>
                            )}

                            <Divider />

                            {/* رکورد پرداخت - Mock Data */}
                            <div className="mt-3 flex flex-col gap-3">
                                <div className="flex flex-row items-center justify-between">
                                    <span className="text-sm text-grayscale-700">
                                        {formatDate(refunds.createdAt || '')}-
                                        پرداخت از طریق{' '}
                                        {getRefundMethodText(refunds.method)}
                                    </span>
                                    <div className="flex items-center gap-3">
                                        <button className="text-sm font-semibold text-primary-600 underline">
                                            جزئیات
                                        </button>
                                        <ShowPrice
                                            price={issuedRefundAmount}
                                            className="text-sm text-grayscale-700"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default RefundDetails
