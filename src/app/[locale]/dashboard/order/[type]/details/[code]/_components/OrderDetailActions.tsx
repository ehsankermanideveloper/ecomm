'use client'

import { Button } from '@/components/ui/button'
import { useTranslations } from 'next-intl'
import { FC } from 'react'

export type OrderDetailActionsProps = {
    showSendReceipt?: boolean
    primaryActionLabel?: string
    showChangePaymentMethod?: boolean
    showViewInvoice?: boolean
    showCreateTicket?: boolean
    onViewInvoice: () => void
    onOpenSendReceipt: () => void
    onOpenChangePayment?: () => void
    onOpenCreateTicket?: () => void
}

const PRIMARY_BTN_CLASS = 'bg-primary-50 text-sm text-primary-500'
const VIEW_INVOICE_BTN_CLASS =
    'border-[1px] border-grayscale-300 bg-transparent text-sm text-grayscale-700'

/**
 * Desktop: inline action buttons (used inside Order Summary card).
 */
export const OrderDetailActionsDesktop: FC<OrderDetailActionsProps> = ({
    showSendReceipt,
    primaryActionLabel,
    showChangePaymentMethod,
    showViewInvoice,
    showCreateTicket,
    onViewInvoice,
    onOpenSendReceipt,
    onOpenChangePayment,
    onOpenCreateTicket,
}) => {
    const t = useTranslations()
    const hasAny =
        showViewInvoice ||
        showSendReceipt ||
        showChangePaymentMethod ||
        showCreateTicket
    if (!hasAny) return null

    return (
        <div className="hidden items-center justify-end gap-2 lg:flex">
            {/* {showChangePaymentMethod && (
                <Button
                    className={PRIMARY_BTN_CLASS}
                    onClick={onOpenChangePayment}
                >
                    {t('order-change-payment-method')}
                </Button>
            )} */}
            {showSendReceipt && (
                <Button
                    className={PRIMARY_BTN_CLASS}
                    onClick={onOpenSendReceipt}
                >
                    {primaryActionLabel || t('order-send-receipt')}
                </Button>
            )}
            {showCreateTicket && (
                <Button
                    className={PRIMARY_BTN_CLASS}
                    onClick={onOpenCreateTicket}
                >
                    {t('order-ticket')}
                </Button>
            )}
            <Button
                className={VIEW_INVOICE_BTN_CLASS}
                onClick={onViewInvoice}
                disabled={!showViewInvoice}
            >
                {t('order-view-invoice')}
            </Button>
        </div>
    )
}

/**
 * Mobile: sticky bottom action bar.
 */
export const OrderDetailActionsMobile: FC<OrderDetailActionsProps> = ({
    showSendReceipt,
    primaryActionLabel,
    showChangePaymentMethod,
    showViewInvoice,
    showCreateTicket,
    onViewInvoice,
    onOpenSendReceipt,
    onOpenChangePayment,
    onOpenCreateTicket,
}) => {
    const t = useTranslations()
    const hasAny =
        showViewInvoice ||
        showSendReceipt ||
        showChangePaymentMethod ||
        showCreateTicket
    if (!hasAny) return null

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-grayscale-200 bg-white p-4 lg:hidden">
            <div className="flex w-full gap-2">
                <Button
                    className={`w-full ${VIEW_INVOICE_BTN_CLASS}`}
                    onClick={onViewInvoice}
                    disabled={!showViewInvoice}
                >
                    {t('order-view-invoice')}
                </Button>
                {showSendReceipt && (
                    <Button
                        className={`w-full ${PRIMARY_BTN_CLASS}`}
                        onClick={onOpenSendReceipt}
                    >
                        {primaryActionLabel || t('order-send-receipt')}
                    </Button>
                )}
                {/* {showChangePaymentMethod && (
                    <Button
                        className={`w-full ${PRIMARY_BTN_CLASS}`}
                        onClick={onOpenChangePayment}
                    >
                        {t('order-change-payment-method')}
                    </Button>
                )} */}
                {showCreateTicket && (
                    <Button
                        className={`w-full ${PRIMARY_BTN_CLASS}`}
                        onClick={onOpenCreateTicket}
                    >
                        {t('order-ticket')}
                    </Button>
                )}
            </div>
        </div>
    )
}
