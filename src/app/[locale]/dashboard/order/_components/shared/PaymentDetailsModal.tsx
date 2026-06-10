'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Skeleton } from '@/components/ui/skeleton'
import useResponsive from '@/lib/useResponsive'
import { ReceiptText } from 'iconsax-react'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { type FC, useMemo } from 'react'
import useBankTransferDetails from '@/queries/bankTransfer/useBankTransferDetails'
import useOrderRefundDetails from '@/queries/order/useOrderRefundDetails'
import type {
    OrderRefundDetailsResult,
    RefundDetailsMoney,
} from '@/queries/order/getOrderRefundDetailsFetch'
import { formatDateStandard } from '@/lib/utils'

export type PaymentDetailsModalVariant = 'payment' | 'refund'

interface PaymentDetailsModalProps {
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    orderCode?: string
    /** Default `payment` — bank transfer receipt from payment API */
    variant?: PaymentDetailsModalVariant
}

function formatMoneyField(
    input: OrderRefundDetailsResult['amount']
): { value: number; currency?: { symbol: string; name: string } } {
    if (input === null || input === undefined) {
        return { value: 0 }
    }
    if (typeof input === 'number') {
        return { value: Number.isFinite(input) ? input : 0 }
    }
    if (typeof input === 'string') {
        const n = Number(String(input).replace(/,/g, '').trim())
        return { value: Number.isFinite(n) ? n : 0 }
    }
    const fp = input as RefundDetailsMoney
    if (fp.fixed?.value !== undefined && fp.fixed?.value !== null) {
        const raw = fp.fixed.value
        const n =
            typeof raw === 'number'
                ? raw
                : Number(String(raw).replace(/,/g, '').trim())
        return {
            value: Number.isFinite(n) ? n : 0,
            currency: fp.fixed.currency,
        }
    }
    return { value: 0 }
}

function receiptFileLink(file: {
    file?: { link?: string }
    link?: string
}): string | undefined {
    return file.file?.link || file.link
}

const PaymentDetailsModal: FC<PaymentDetailsModalProps> = ({
    open,
    onClose,
    onOpenChange,
    orderCode,
    variant = 'payment',
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const isPayment = variant === 'payment'
    const locale=useLocale()

    const paymentQuery = useBankTransferDetails(
        open && isPayment ? orderCode : undefined
    )
    const refundQuery = useOrderRefundDetails(
        orderCode,
        Boolean(open && !isPayment)
    )

    const isLoading = isPayment
        ? paymentQuery.isLoading
        : refundQuery.isLoading
    const isError = isPayment ? paymentQuery.isError : refundQuery.isError
    const paymentData = paymentQuery.data
    const refundData = refundQuery.data

    const details = paymentData?.result?.[0]
    const refundDetails = refundData?.result

    const formatDate = (dateString: string | undefined | null) => {
        if (!dateString) return '-'
        try {
            const date = new Date(dateString)
            return new Intl.DateTimeFormat('fa-IR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            }).format(date)
        } catch {
            return String(dateString)
        }
    }

    const formatPrice = (
        price: number | undefined,
        currency?: { symbol: string; name: string }
    ) => {
        if (price === undefined) return '-'
        const symbol = currency?.symbol || '؋'
        return `${price.toLocaleString()} ${symbol}`
    }

    const receiptImage = details?.documents?.[0]?.file?.link

    const refundReceiptLinks = useMemo(() => {
        if (!refundDetails?.receiptFiles?.length) return []
        return refundDetails.receiptFiles
            .map(receiptFileLink)
            .filter((u: string | undefined): u is string => Boolean(u))
    }, [refundDetails?.receiptFiles])

    const modalTitle = isPayment
        ? t('paymentDetails.title')
        : t('paymentDetails.refund-title')
    const errorMessage = isPayment
        ? t('paymentDetails.error')
        : t('paymentDetails.refund-error')

    const showPaymentError =
        isPayment &&
        (isError || !details || paymentData?.success === false)
    const showRefundError =
        !isPayment &&
        (isError ||
            refundData?.success === false ||
            !refundDetails ||
            (typeof refundDetails === 'object' &&
                Object.keys(refundDetails).length === 0))

    if (isLoading) {
        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : modalTitle}
                desktopWidth="max-w-[406px]"
            >
                <div className="flex flex-col gap-4 p-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                </div>
            </ResponsiveModal>
        )
    }

    if (showPaymentError || showRefundError) {
        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : modalTitle}
                desktopWidth="max-w-[406px]"
            >
                <div className="flex flex-col items-center justify-center py-8">
                    <p className="text-grayscale-700">{errorMessage}</p>
                </div>
            </ResponsiveModal>
        )
    }

    if (isPayment && details) {
        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : modalTitle}
                desktopWidth="max-w-[406px]"
            >
                {() => (
                    <div className="flex flex-col gap-4">
                        {isDesktop && (
                            <div className="mb-2 flex flex-col gap-3">
                                <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                                    <ReceiptText size={24} />
                                </div>
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {modalTitle}
                                </p>
                            </div>
                        )}

                        <div className="flex items-center gap-2.5">
                            <span className="text-sm font-semibold text-grayscale-600">
                                {t('paymentDetails.order-code')}:
                            </span>
                            <span className="text-xl font-semibold text-primary-600">
                                #{orderCode}
                            </span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <DetailRow
                                label={t('paymentDetails.transaction-date')}
                                value={formatDateStandard(details.transactionDate,locale)}
                            />
                            <DetailRow
                                label={t('paymentDetails.bank-name')}
                                value={details.bankName}
                            />
                            <DetailRow
                                label={t('paymentDetails.transaction-code')}
                                value={details.transactionCode}
                            />
                            <DetailRow
                                label={t('paymentDetails.amount')}
                                value={formatPrice(
                                    details.formattedPrice?.fixed?.value ??
                                        details.price,
                                    details.formattedPrice?.fixed?.currency ??
                                        details.currency
                                )}
                            />
                            {details.description && (
                                <DetailRow
                                    label={t('paymentDetails.notes')}
                                    value={details.description}
                                />
                            )}
                        </div>

                        {receiptImage && (
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-grayscale-600">
                                    {t('paymentDetails.receipt-image')}:
                                </span>
                                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-grayscale-200">
                                     <Image
                   loading="lazy"
                                        src={receiptImage}
                                        alt="Receipt"
                                        fill
                                        unoptimized
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </ResponsiveModal>
        )
    }

    if (!isPayment && refundDetails) {
        const amount = formatMoneyField(refundDetails.amount)
        const initial = formatMoneyField(refundDetails.initialRefundAmount)
        const due = formatMoneyField(refundDetails.refundDue)
        const cur =
            amount.currency || initial.currency || due.currency || undefined

        const refundMethodLabel = (method: string | undefined) => {
            if (!method) return '-'
            if (method === 'bank_transfer') {
                return t('order-cancel-refund-method-bank-transfer')
            }
            return method
        }

        const cust = refundDetails.customerBankAccount
        const instr = refundDetails.bankPaymentInstructions
        const rpm = refundDetails.refundPaymentMethod

        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : modalTitle}
                desktopWidth="max-w-[406px]"
            >
                {() => (
                    <div className="flex flex-col gap-4">
                        {isDesktop && (
                            <div className="mb-2 flex flex-col gap-3">
                                <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                                    <ReceiptText size={24} />
                                </div>
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {modalTitle}
                                </p>
                            </div>
                        )}

                        <div className="flex items-center gap-2.5">
                            <span className="text-sm font-semibold text-grayscale-600">
                                {t('paymentDetails.order-code')}:
                            </span>
                            <span className="text-xl font-semibold text-primary-600">
                                #{orderCode}
                            </span>
                        </div>

                        <div className="flex flex-col gap-4">
                            <DetailRow
                                label={t('paymentDetails.refund-method')}
                                value={refundMethodLabel(refundDetails.method)}
                            />
                            {refundDetails.transactionDate ? (
                                <DetailRow
                                    label={t('paymentDetails.transaction-date')}
                                    value={formatDateStandard(
                                        refundDetails.transactionDate, locale
                                    )}
                                />
                            ) : null}
                            {refundDetails.transactionCode ? (
                                <DetailRow
                                    label={t('paymentDetails.transaction-code')}
                                    value={refundDetails.transactionCode}
                                />
                            ) : null}
                            <DetailRow
                                label={t('paymentDetails.refund-amount')}
                                value={formatPrice(amount.value, cur)}
                            />
                            {rpm?.description ? (
                                <DetailRow
                                    label={t(
                                        'paymentDetails.refund-payment-method-desc'
                                    )}
                                    value={rpm.description}
                                />
                            ) : null}
                            {cust?.accountName ? (
                                <DetailRow
                                    label={t(
                                        'paymentDetails.customer-account-name'
                                    )}
                                    value={cust.accountName}
                                />
                            ) : null}
                            {cust?.bank?.name ? (
                                <DetailRow
                                    label={t('paymentDetails.bank-name')}
                                    value={cust.bank.name}
                                />
                            ) : null}
                            {cust?.accountNumber ? (
                                <DetailRow
                                    label={t(
                                        'paymentDetails.customer-account-number'
                                    )}
                                    value={cust.accountNumber}
                                />
                            ) : null}
                            {refundDetails.notes ? (
                                <DetailRow
                                    label={t('paymentDetails.notes')}
                                    value={refundDetails.notes}
                                />
                            ) : null}
                        </div>

                        {refundReceiptLinks.length > 0 ? (
                            <div className="flex flex-col gap-3">
                                <span className="text-sm font-semibold text-grayscale-600">
                                    {t('paymentDetails.refund-receipts')}:
                                </span>
                                {refundReceiptLinks.map((src: string, i: number) => (
                                    <div
                                        key={`${src}-${i}`}
                                        className="relative h-48 w-full overflow-hidden rounded-xl border border-grayscale-200"
                                    >
                                         <Image
                   loading="lazy"
                                            src={src}
                                            alt=""
                                            fill
                                            unoptimized
                                            className="object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : null}
                    </div>
                )}
            </ResponsiveModal>
        )
    }

    return null
}

interface DetailRowProps {
    label: string
    value: string | React.ReactNode
}

const DetailRow: FC<DetailRowProps> = ({ label, value }) => {
    return (
        <div className="flex items-start justify-between gap-4">
            <span className="text-sm font-normal text-grayscale-700">
                {label}
            </span>
            <span className="text-end text-sm font-semibold text-grayscale-950">
                {value}
            </span>
        </div>
    )
}

export default PaymentDetailsModal
