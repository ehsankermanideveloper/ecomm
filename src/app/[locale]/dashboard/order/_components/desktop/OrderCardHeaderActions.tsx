'use client'

import { useMemo, useState } from 'react'
import { useParams, usePathname } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { More } from 'iconsax-react'

import PopoverCustom from '@/components/popover'
import ShowPrice from '@/components/showPrice'
import { PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Link } from '@/navigation'
import { PaymentStatusEnum, ResultOrder } from '@/queries/order/type'
import { formatDateByLocale, formatDateToPersian } from '@/lib/formatDate'
import { getDefaultBankTransferAmount } from '../../_utils/getDefaultBankTransferAmount'

import CancelOrderDialog from '../shared/cancel-order/CancelOrderModal'
import WriteReviewModal from '../shared/WriteReviewModal'
import InvoiceModal, { InvoiceData } from '../shared/InvoiceModal'
import BankTransferReceiptModal from '../shared/BankTransferReceiptModal'
import { Button } from '@/components/ui/button'

interface OrderCardHeaderActionsProps extends ResultOrder {
    onCancelSuccess?: () => void
}

const OrderCardHeaderActions = (props: OrderCardHeaderActionsProps) => {
    const t = useTranslations()
    const locale = useLocale()
    const pathname = usePathname()
    const params = useParams()
    const isCancelledPage = pathname?.includes('CANCELLED')
    const isPaymentPendingPage = pathname?.includes('PAYMENT_PENDING')
    const isPendingPage = pathname?.includes('PENDING')

    // Modal states
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false)
    const [isWriteReviewModalOpen, setIsWriteReviewModalOpen] = useState(false)
    const [isBankTransferModalOpen, setIsBankTransferModalOpen] =
        useState(false)
    const [isCancelOrderModalOpen, setIsCancelOrderModalOpen] = useState(false)

    const {
        orderCode,
        createdAt,
        paymentMethod,
        cart,
        paymentDue,
        paymentType,
        paymentStatus,
        user,
        destination,
        items,
        onCancelSuccess,
    } = props

    // Build invoice data from order props
    const invoiceData: InvoiceData | undefined = useMemo(() => {
        // Determine payment status
        let status: 'paid' | 'pending' | 'overdue' = 'pending'
        if (paymentStatus === PaymentStatusEnum.PAID) {
            status = 'paid'
        } else if (paymentStatus === PaymentStatusEnum.NOT_PAID) {
            status = 'overdue'
        }

        // Calculate due date (7 days from issue date)
        const issueDate = new Date(createdAt)
        const dueDate = new Date(issueDate)
        dueDate.setDate(dueDate.getDate() + 7)

        // Build customer address
        const customerAddress = destination
            ? `${destination.postalAddress}, ${destination.city.name}, ${destination.state.name}`
            : ''

        // Build invoice items
        const invoiceItems = (items || []).map((item) => ({
            description:
                item.productInstance?.title || item.product?.modelName || '',
            subText:
                item.productInstance?.fieldsValue
                    ?.map((f) => `${f.field?.name}: ${f.value}`)
                    .join(', ') || '',
            quantity: item.qty || 1,
            unitPrice: item.productInstance?.price || 0,
            amount: (item.productInstance?.price || 0) * (item.qty || 1),
        }))

        // Calculate totals
        const total = cart?.invoice?.total?.fixed?.value
            ? Number(cart.invoice.total.fixed.value)
            : 0
        const totalDue = paymentDue?.remaining?.paymentDue?.fixed?.value
            ? Number(paymentDue.remaining.paymentDue.fixed.value)
            : total

        return {
            invoiceNumber: orderCode || '',
            status,
            issueDate: formatDateByLocale(createdAt, locale),
            dueDate: formatDateByLocale(dueDate.toISOString(), locale),
            customerName: `${user?.firstName || ''} ${user?.lastName || ''}`,
            customerAddress,
            customerPhone: user?.phone || '',
            items: invoiceItems,
            total,
            totalDue,
            email: user?.email || undefined,
        }
    }, [
        createdAt,
        paymentStatus,
        destination,
        items,
        cart,
        paymentDue,
        orderCode,
        user,
        locale,
    ])

    // Determine the payment/refund state for display
    const paymentState = useMemo(() => {
        if (!paymentDue?.remaining) return null

        const {
            paymentDue: dueAmount,
            pending: pendingAmount,
            confirmed: confirmedAmount,
        } = paymentDue.remaining

        // For cancelled orders, check refund states first
        if (isCancelledPage) {
            // Refund Issued: when refund has been confirmed
            if (confirmedAmount?.fixed?.value) {
                return {
                    type: 'refund-issued',
                    label: t('order-refund-issued-label'),
                    price: confirmedAmount,
                    colorClass: 'text-success-500',
                }
            }
            // Refund Due: when refund is pending
            if (pendingAmount?.fixed?.value) {
                return {
                    type: 'refund-due',
                    label: t('order-refund-due-label'),
                    price: pendingAmount,
                    colorClass: 'text-warning-500',
                }
            }
        }

        // Payment Due: for non-cancelled orders or when no refund state applies
        if (dueAmount?.fixed?.value) {
            return {
                type: 'payment-due',
                label: t('order-payment-due-label'),
                price: dueAmount,
                colorClass: 'text-success-500',
            }
        }

        return null
    }, [paymentDue, isCancelledPage, t])

    const menu = useMemo(() => {
        return (
            <PopoverCustom>
                <PopoverTrigger className="flex items-center gap-2 bg-transparent ps-0 text-base-black hover:bg-transparent data-[state=open]:bg-transparent">
                    <More className="rotate-90 text-grayscale-700" size={18} />
                </PopoverTrigger>

                <PopoverContent className="ml-10 mt-2 w-[180px] overflow-hidden rounded-[0.5rem] p-0">
                    <ul className="flex list-none flex-col rounded-md bg-white space-1 py-2">
                        <li className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50">
                            <Link
                                href={{
                                    pathname:
                                        '/dashboard/order/[type]/details/[code]',
                                    params: {
                                        type: params.type as string,
                                        code: orderCode,
                                    },
                                }}
                            >
                                {t('order-view-details')}
                            </Link>
                        </li>
                        <li
                            className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50"
                            onClick={() => setIsWriteReviewModalOpen(true)}
                        >
                            {t('order-write-feedback')}
                        </li>
                        <li
                            className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50"
                            onClick={() => setIsInvoiceModalOpen(true)}
                        >
                            {t('order-view-invoice')}
                        </li>
                        {!isCancelledPage &&
                            (isPaymentPendingPage || isPendingPage) && (
                                <li
                                    className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50"
                                    onClick={() =>
                                        setIsCancelOrderModalOpen(true)
                                    }
                                >
                                    {t('order-cancel-order')}
                                </li>
                            )}
                    </ul>
                </PopoverContent>
            </PopoverCustom>
        )
    }, [
        params.type,
        orderCode,
        isCancelledPage,
        isPaymentPendingPage,
        isPendingPage,
        createdAt,
        paymentMethod,
        paymentType,
        cart?.invoice?.total,
        t,
    ])

    // Format date by locale: fa/ps → 1404/05/21 (Jalali), en → 2026/06/21 (Gregorian)
    const formatDate = (dateString: string) => {
        try {
            return formatDateByLocale(dateString, locale)
        } catch {
            return dateString
        }
    }

    return (
        <>
            <div className="flex flex-col gap-5 p-2">
                <div className="flex justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-grayscale-700">
                            {t('order-order-id-label')}
                        </span>
                        <span className="text-sm text-grayscale-950">
                            #{orderCode}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        {isPaymentPendingPage && (
                            <Button
                                variant="secondary"
                                className="h-[30px] text-xs"
                                onClick={() => setIsBankTransferModalOpen(true)}
                                disabled={
                                    !paymentDue?.remaining?.paymentDue?.fixed
                                        ?.value ||
                                    Number(
                                        paymentDue?.remaining?.paymentDue?.fixed
                                            ?.value
                                    ) === 0
                                }
                            >
                                {t('order-upload-bank-transfer-receipt')}
                            </Button>
                        )}
                        <div className="flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-md bg-grayscale-100">
                            {menu}
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-5">
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-grayscale-700">
                                {t('order-order-date-label')}
                            </span>
                            <span
                                className="text-sm text-grayscale-950"
                                style={{ direction: 'ltr' }}
                            >
                                {formatDate(createdAt)}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-grayscale-700">
                                {t('order-payment-type-label')}
                            </span>
                            <span className="text-sm text-grayscale-950">
                                {paymentMethod?.name || '-'}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-grayscale-700">
                            {t('order-total-value-label')}
                        </span>
                        <ShowPrice
                            price={cart?.invoice?.total}
                            className="text-sm text-grayscale-950"
                        />
                    </div>
                </div>
            </div>

            {/* Write Review Modal */}
            <WriteReviewModal
                open={isWriteReviewModalOpen}
                onClose={() => setIsWriteReviewModalOpen(false)}
            />

            {/* Invoice Modal */}
            {invoiceData && (
                <InvoiceModal
                    open={isInvoiceModalOpen}
                    onClose={() => setIsInvoiceModalOpen(false)}
                    invoice={invoiceData}
                />
            )}

            {/* Bank Transfer Receipt Modal */}
            <BankTransferReceiptModal
                orderCode={orderCode}
                open={isBankTransferModalOpen}
                onClose={() => setIsBankTransferModalOpen(false)}
                defaultAmount={getDefaultBankTransferAmount(props)}
            />

            {/* Cancel Order Modal */}
            <CancelOrderDialog
                open={isCancelOrderModalOpen}
                onOpenChange={setIsCancelOrderModalOpen}
                orderCode={orderCode}
                createdAt={createdAt}
                paymentMethod={paymentMethod}
                paymentType={paymentType}
                total={cart?.invoice?.total}
                onCancelSuccess={onCancelSuccess}
            />
        </>
    )
}

export default OrderCardHeaderActions
