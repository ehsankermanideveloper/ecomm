import ShowPrice from '@/components/showPrice'
import { FormattedPrice } from '@/queries/types'
import { Refunds } from '@/queries/order/type'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import Divider from '@/components/divider'
import { formatDateStandard } from '@/lib/utils'
import { useLocale, useTranslations } from 'next-intl'

type CurrencyShape = { name: string; symbol: string }

function toSafeAmount(value: unknown): number {
    if (value === null || value === undefined) return 0
    if (typeof value === 'number') {
        return Number.isFinite(value) ? value : 0
    }
    const n = Number(String(value).replace(/,/g, '').trim())
    return Number.isFinite(n) ? n : 0
}

function extractRefundMoneyField(input: unknown): {
    value: number
    currency?: CurrencyShape
} {
    if (input === null || input === undefined) {
        return { value: 0 }
    }
    if (typeof input === 'number' || typeof input === 'string') {
        return { value: toSafeAmount(input) }
    }
    if (typeof input === 'object' && input !== null && 'fixed' in input) {
        const fp = input as {
            fixed?: { value?: unknown; currency?: CurrencyShape }
        }
        if (fp.fixed && fp.fixed.value !== undefined && fp.fixed.value !== null) {
            const c = fp.fixed.currency
            return {
                value: toSafeAmount(fp.fixed.value),
                currency:
                    c?.symbol != null || c?.name != null
                        ? {
                              name: c?.name ?? '',
                              symbol: c?.symbol ?? '',
                          }
                        : undefined,
            }
        }
    }
    return { value: 0 }
}

function toFormattedPrice(
    field: unknown,
    fallbackCurrency: CurrencyShape
): FormattedPrice {
    const { value, currency } = extractRefundMoneyField(field)
    return {
        fixed: {
            value,
            currency: currency ?? fallbackCurrency,
        },
    }
}

interface RefundDetailsProps {
    refunds: Refunds
    canChooseRefundPaymentMethod?: boolean
    invoiceCurrency?: { name: string; symbol: string }
    onChooseRefundMethod?: () => void
    onRefundDetailsClick?: () => void
}

const RefundDetails = ({
    refunds,
    canChooseRefundPaymentMethod = false,
    invoiceCurrency,
    onChooseRefundMethod,
    onRefundDetailsClick,
}: RefundDetailsProps) => {
    const t = useTranslations()
    const locale = useLocale()

    if (!refunds) return null
    if (Object.keys(refunds as Record<string, unknown>).length === 0) return null

    const currency = refunds.currency ??
        invoiceCurrency ?? {
            name: '',
            symbol: '',
        }

    const buildFormattedPrice = (value: unknown): FormattedPrice => ({
        fixed: {
            value: toSafeAmount(value),
            currency,
        },
    })

    const refundableAmount = toFormattedPrice(refunds.amount, currency)
    const orderPaidAmount = toFormattedPrice(refunds.orderPaidAmount, currency)
    const issuedRefundAmount = toFormattedPrice(refunds.paidRefund, currency)

    const hasDeductions =
        refunds.deductions &&
        (refunds.deductions.restockingFee ||
            refunds.deductions.shippingAndHandling ||
            (refunds.deductions.customDeductions &&
                refunds.deductions.customDeductions.length > 0))

    const calculateTotalDeductions = (): number => {
        if (!refunds.deductions) return 0

        let total = 0

        if (refunds.deductions.restockingFee?.amount != null) {
            total += toSafeAmount(refunds.deductions.restockingFee.amount)
        }

        if (refunds.deductions.shippingAndHandling?.amount != null) {
            total += toSafeAmount(refunds.deductions.shippingAndHandling.amount)
        }

        if (refunds.deductions.customDeductions) {
            refunds.deductions.customDeductions.forEach((deduction) => {
                total += toSafeAmount(deduction.amount)
            })
        }

        return total
    }

    const totalDeductions = calculateTotalDeductions()
    const totalDeductionsPrice = buildFormattedPrice(totalDeductions)

    const getRefundMethodText = (method: string) => {
        switch (method) {
            case 'bank_transfer':
                return t('order-cancel-refund-method-bank-transfer')
            default:
                return method
        }
    }

    const formatRefundDate = (dateString: string) => {
        if (!dateString) return ''
        return formatDateStandard(dateString, locale)
    }

    const isFullRefund = refunds.type === 'full'

    const issuedRefundNum = extractRefundMoneyField(refunds.issuedRefund).value
    const showRefundMethodPicker = canChooseRefundPaymentMethod === true

    const showRefundRecordFooter =
        issuedRefundNum > 0 ||
        Boolean(String(refunds.transactionCode ?? '').trim()) ||
        Boolean(refunds.transactionDate)

    return (
        <Accordion type="single" collapsible defaultValue="refund-details">
            <AccordionItem value="refund-details" className="border-none p-2">
                <AccordionTrigger className="no-underline hover:no-underline">
                    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-start">
                        <span className="text-lg font-semibold text-grayscale-950">
                            {t('order-refund-details-title')}
                        </span>
                        {showRefundMethodPicker ? (
                            <span className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-error-50 px-2.5 py-1 text-sm font-medium text-error-700">
                                <span className="whitespace-nowrap">
                                    {t('order-refund-badge-amount')}
                                </span>
                                <ShowPrice
                                    price={refundableAmount}
                                    className="text-sm font-semibold text-error-700"
                                />
                            </span>
                        ) : null}
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="flex flex-col gap-3 pt-3">
                        <div className="flex w-full flex-col gap-2">
                            <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-3">
                                <span className="text-sm text-grayscale-700">
                                    {t('order-refund-via-label')}
                                </span>
                                {showRefundMethodPicker ? (
                                    <Button
                                        type="button"
                                        variant="link"
                                        size="sm"
                                        className="h-auto shrink-0 p-0 text-sm font-medium text-primary-600 underline decoration-primary-600 underline-offset-2"
                                        onClick={() =>
                                            onChooseRefundMethod?.()
                                        }
                                    >
                                        {t('order-refund-choose-method-link')}
                                    </Button>
                                ) : (
                                    <span className="text-sm font-bold text-grayscale-950">
                                        {getRefundMethodText(refunds.method)}
                                    </span>
                                )}
                            </div>

                            {isFullRefund ? (
                                !(showRefundMethodPicker && !hasDeductions) ? (
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm font-bold text-grayscale-950">
                                            {t('order-refund-amount-refundable')}
                                        </span>
                                        <ShowPrice
                                            price={refundableAmount}
                                            className="text-sm font-bold text-grayscale-950"
                                        />
                                    </div>
                                ) : null
                            ) : (
                                <>
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm text-grayscale-700">
                                            {t('order-refund-amount-paid')}
                                        </span>
                                        <ShowPrice
                                            price={orderPaidAmount}
                                            className="text-sm text-grayscale-700"
                                        />
                                    </div>

                                    {hasDeductions && (
                                        <>
                                            <div className="mb-3 flex items-center justify-between">
                                                <span className="text-sm text-grayscale-700">
                                                    {t(
                                                        'order-refund-deductions-label'
                                                    )}
                                                </span>
                                                <ShowPrice
                                                    price={totalDeductionsPrice}
                                                    className="text-sm text-error-600"
                                                />
                                            </div>
                                            <Divider />
                                        </>
                                    )}

                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm text-grayscale-700">
                                            {t('order-refund-amount-issued')}
                                        </span>
                                        <ShowPrice
                                            price={issuedRefundAmount}
                                            className="text-sm text-grayscale-700"
                                        />
                                    </div>

                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="text-sm font-bold text-grayscale-950">
                                            {t('order-refund-amount-refundable')}
                                        </span>
                                        <ShowPrice
                                            price={refundableAmount}
                                            className="text-sm font-bold text-grayscale-950"
                                        />
                                    </div>
                                </>
                            )}

                            {isFullRefund &&
                            showRefundMethodPicker &&
                            !hasDeductions ? (
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="text-sm font-bold text-grayscale-950">
                                        {t('order-refund-amount-refundable')}
                                    </span>
                                    <ShowPrice
                                        price={refundableAmount}
                                        className="text-sm font-bold text-grayscale-950"
                                    />
                                </div>
                            ) : null}

                            {showRefundRecordFooter ? (
                                <>
                                    <Divider />

                                    <div className="mt-3 flex flex-col gap-3">
                                        <div className="flex flex-row items-center justify-between gap-2">
                                            <span className="text-sm text-grayscale-700">
                                                {formatRefundDate(
                                                    refunds.createdAt || ''
                                                )}{' '}
                                                — {t('order-payment-via')}{' '}
                                                {getRefundMethodText(
                                                    refunds.method
                                                )}
                                            </span>
                                            <div className="flex shrink-0 items-center gap-3">
                                                <button
                                                    type="button"
                                                    className="text-sm font-semibold text-primary-600 underline"
                                                    onClick={() =>
                                                        onRefundDetailsClick?.()
                                                    }
                                                >
                                                    {t('details')}
                                                </button>
                                                <ShowPrice
                                                    price={issuedRefundAmount}
                                                    className="text-sm text-grayscale-700"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

export default RefundDetails
