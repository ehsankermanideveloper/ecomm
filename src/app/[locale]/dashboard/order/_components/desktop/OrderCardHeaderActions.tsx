'use client'

import { More } from 'iconsax-react'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { useLocale, useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import PopoverCustom from '@/components/popover'
import ShowPrice from '@/components/showPrice'
import { PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { formatDateByLocale } from '@/lib/formatDate'
import { Link } from '@/navigation'
import { ResultOrder } from '@/queries/order/type'
import { buildInvoiceFromOrder } from '../../[type]/details/[code]/_hooks/useOrderData'
import { getDefaultBankTransferAmount } from '../../_utils/getDefaultBankTransferAmount'
import {
    canRetryStripePayment,
    isBankTransferPayment,
    isCancelActionDisabled,
    isPaymentPendingTab,
    shouldShowCancelAction,
} from '../../_utils/payment-state'

import { Button } from '@/components/ui/button'
import { cn, formatDateStandard } from '@/lib/utils'
import BankTransferReceiptModal from '../shared/BankTransferReceiptModal'
import CancelOrderDialog from '../shared/cancel-order/CancelOrderModal'
import InvoiceModal, { InvoiceData } from '../shared/InvoiceModal'
import StripePaymentModal from '../shared/StripePaymentModal'
import WriteReviewModal from '../shared/WriteReviewModal'

interface OrderCardHeaderActionsProps extends ResultOrder {
    onCancelSuccess?: () => void
}

const OrderCardHeaderActions = (props: OrderCardHeaderActionsProps) => {
    const t = useTranslations()
    const tBankReceipt = useTranslations('bankTransferReceipt')
    const locale = useLocale()
    const params = useParams()

    // Modal states
    const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false)
    const [isWriteReviewModalOpen, setIsWriteReviewModalOpen] = useState(false)
    const [isBankTransferModalOpen, setIsBankTransferModalOpen] =
        useState(false)
    const [isStripePaymentModalOpen, setIsStripePaymentModalOpen] =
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

    const canRetryOnlinePayment = canRetryStripePayment({
        paymentMethod,
        paymentType,
        paymentStatus,
    })
    const isAwaitingPaymentTab = isPaymentPendingTab(props)
    const canShowBankTransferReceiptAction =
        isAwaitingPaymentTab && isBankTransferPayment(props)
    const canShowCancelAction = shouldShowCancelAction(props)

    const invoiceData: InvoiceData | undefined = useMemo(() => {
        const { onCancelSuccess: _omit, ...order } = props
        return buildInvoiceFromOrder(order, (dateString) =>
            formatDateByLocale(dateString || '', locale)
        )
    }, [props, locale])

    const menu = useMemo(() => {
        const isCancelDisabled = isCancelActionDisabled(props)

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
                        {/* <li
                            className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50"
                            onClick={() => setIsWriteReviewModalOpen(true)}
                        >
                            {t('order-write-feedback')}
                        </li> */}
                        <li
                            className="cursor-pointer py-2 px-3 text-sm text-grayscale-900 hover:bg-primary-50"
                            onClick={() => setIsInvoiceModalOpen(true)}
                        >
                            {t('order-view-invoice')}
                        </li>
                        {canShowCancelAction && (
                                <li
                                    className={cn(
                                        'py-2 px-3 text-sm',
                                        isCancelDisabled
                                            ? 'cursor-not-allowed text-grayscale-400'
                                            : 'cursor-pointer text-grayscale-900 hover:bg-primary-50'
                                    )}
                                    onClick={() => {
                                        if (isCancelDisabled) return
                                        setIsCancelOrderModalOpen(true)
                                    }}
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
        canShowCancelAction,
        t,
    ])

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
                        {isAwaitingPaymentTab &&
                            (canRetryOnlinePayment ? (
                                <Button
                                    variant="secondary"
                                    className="h-[30px] text-xs"
                                    onClick={() =>
                                        setIsStripePaymentModalOpen(true)
                                    }
                                >
                                    {t('pay')}
                                </Button>
                            ) : canShowBankTransferReceiptAction ? (
                                <Button
                                    variant="secondary"
                                    className="h-[30px] text-xs"
                                    onClick={() =>
                                        setIsBankTransferModalOpen(true)
                                    }
                                    disabled={
                                        !paymentDue?.remaining?.paymentDue?.fixed
                                            ?.value ||
                                        Number(
                                            paymentDue?.remaining?.paymentDue
                                                ?.fixed?.value
                                        ) === 0
                                    }
                                >
                                    {t('order-upload-bank-transfer-receipt')}
                                </Button>
                            ) : null)}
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
                                {formatDateStandard(createdAt,locale)}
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
            <ResponsiveModal
                open={isBankTransferModalOpen}
                onOpenChange={setIsBankTransferModalOpen}
                onClose={() => setIsBankTransferModalOpen(false)}
                modalName={tBankReceipt('title')}
                desktopWidth="max-w-lg"
                desktopHeight="max-h-[90vh]"
            >
                {({ handleClose }) => (
                    <BankTransferReceiptModal
                        orderCode={orderCode}
                        onClose={handleClose}
                        defaultAmount={getDefaultBankTransferAmount(props)}
                    />
                )}
            </ResponsiveModal>

            <StripePaymentModal
                open={isStripePaymentModalOpen}
                onOpenChange={setIsStripePaymentModalOpen}
                orderCode={orderCode}
            />

            {/* Cancel Order Modal */}
            <CancelOrderDialog
                open={isCancelOrderModalOpen}
                onOpenChange={setIsCancelOrderModalOpen}
                orderCode={orderCode}
                createdAt={createdAt}
                paymentMethod={paymentMethod}
                paymentType={paymentType}
                paymentStatus={paymentStatus}
                total={cart?.invoice?.total}
                onCancelSuccess={onCancelSuccess}
            />
        </>
    )
}

export default OrderCardHeaderActions
