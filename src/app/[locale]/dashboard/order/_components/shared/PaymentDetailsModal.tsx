'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Skeleton } from '@/components/ui/skeleton'
import useResponsive from '@/lib/useResponsive'
import { ReceiptText } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { type FC } from 'react'
import useBankTransferDetails from '@/queries/bankTransfer/useBankTransferDetails'

interface PaymentDetailsModalProps {
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    orderCode?: string
}

const PaymentDetailsModal: FC<PaymentDetailsModalProps> = ({
    open,
    onClose,
    onOpenChange,
    orderCode,
}) => {
    const t = useTranslations()
    const { isDesktop } = useResponsive()
    const { data, isLoading, isError } = useBankTransferDetails(
        open ? orderCode : undefined
    )

    // Get the first item from the result array
    const details = data?.result?.[0]

    // Format date for display
    const formatDate = (dateString: string | undefined) => {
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
            return dateString
        }
    }

    // Format price with currency
    const formatPrice = (
        price: number | undefined,
        currency?: { symbol: string; name: string }
    ) => {
        if (price === undefined) return '-'
        const symbol = currency?.symbol || '؋'
        return `${price.toLocaleString()} ${symbol}`
    }

    // Get receipt image from documents
    const receiptImage = details?.documents?.[0]?.file?.link

    // Render loading skeleton
    if (isLoading) {
        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : t('paymentDetails.title')}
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

    // Render error state
    if (isError || !details) {
        return (
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={isDesktop ? undefined : t('paymentDetails.title')}
                desktopWidth="max-w-[406px]"
            >
                <div className="flex flex-col items-center justify-center py-8">
                    <p className="text-grayscale-700">
                        {t('paymentDetails.error')}
                    </p>
                </div>
            </ResponsiveModal>
        )
    }

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={isDesktop ? undefined : t('paymentDetails.title')}
            desktopWidth="max-w-[406px]"
        >
            {({ handleClose }) => (
                <div className="flex flex-col gap-4">
                    {/* Desktop: Header with Icon */}
                    {isDesktop && (
                        <div className="mb-2 flex flex-col gap-3">
                            <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-600">
                                <ReceiptText size={24} />
                            </div>
                            <p className="text-lg font-semibold text-grayscale-950">
                                {t('paymentDetails.title')}
                            </p>
                        </div>
                    )}

                    {/* Order Code - Special styling */}
                    <div className="flex items-center gap-2.5">
                        <span className="text-sm font-semibold text-grayscale-600">
                            {t('paymentDetails.order-code')}:
                        </span>
                        <span className="text-xl font-semibold text-primary-600">
                            #{orderCode}
                        </span>
                    </div>

                    {/* Details List */}
                    <div className="flex flex-col gap-4">
                        {/* Transaction Date */}
                        <DetailRow
                            label={t('paymentDetails.transaction-date')}
                            value={formatDate(details.transactionDate)}
                        />

                        {/* Bank Name */}
                        <DetailRow
                            label={t('paymentDetails.bank-name')}
                            value={details.bankName}
                        />

                        {/* Transaction Code */}
                        <DetailRow
                            label={t('paymentDetails.transaction-code')}
                            value={details.transactionCode}
                        />

                        {/* Amount */}
                        <DetailRow
                            label={t('paymentDetails.amount')}
                            value={formatPrice(
                                details.formattedPrice?.fixed?.value ??
                                    details.price,
                                details.formattedPrice?.fixed?.currency ??
                                    details.currency
                            )}
                        />

                        {/* Notes */}
                        {details.description && (
                            <DetailRow
                                label={t('paymentDetails.notes')}
                                value={details.description}
                            />
                        )}
                    </div>

                    {/* Receipt Image */}
                    {receiptImage && (
                        <>
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-grayscale-600">
                                    {t('paymentDetails.receipt-image')}:
                                </span>
                                <div className="relative h-48 w-full overflow-hidden rounded-xl border border-grayscale-200">
                                    <Image
                                        src={receiptImage}
                                        alt="Receipt"
                                        fill
                                        unoptimized
                                        className="object-contain"
                                    />
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}
        </ResponsiveModal>
    )
}

// Helper component for key-value rows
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
