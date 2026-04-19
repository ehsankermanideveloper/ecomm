'use client'

import Loading from '@/components/loading/Loading'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { type AvailableRefundPaymentMethodItem } from '@/queries/order/useAvailableRefundPaymentMethods'
import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'

import { ConvertCard, Gift, Wallet2 } from 'iconsax-react'

import BankAccountDetailsModal from '../cancel-order/BankAccountDetailsModal'
import CancelOrderOTPModal from '../cancel-order/CancelOrderOTPModal'
import { useRejectOrderFlow as useRejectOrder } from './useRejectOrder'

export type ChooseRefundPaymentMethodModalProps = {
    orderCode: string
    open?: boolean
    onClose?: () => void
    onOpenChange?: (open: boolean) => void
    /** Called after order details are refetched (e.g. extra side effects) */
    onSuccess?: () => void | Promise<void>
    onConfirm?: (item: AvailableRefundPaymentMethodItem) => void
}

// --------------------

function getMethodIcon(type: string) {
    switch (type) {
        case 'BANK_TRANSFER':
            return ConvertCard
        case 'WALLET':
            return Wallet2
        case 'GIFT_CARD':
            return Gift
        default:
            return Wallet2
    }
}

// --------------------

export default function ChooseRefundPaymentMethodModal({
    orderCode,
    open = false,
    onClose,
    onOpenChange,
    onSuccess,
    onConfirm,
}: ChooseRefundPaymentMethodModalProps) {
    const t = useTranslations()
    const { isDesktop } = useResponsive()

    const {
        paymentMethodsList,
        optionsLoading,

        submitRejectOrder,
        submitBankDetails,
        verifyOTP,

        showBankDetailsModal,
        showOTPModal,

        closeBankDetailsModal,
        closeOTPModal,

        isSubmitting,
        isVerifyingOTP,
    } = useRejectOrder({
        orderCode,
        open,
        onOpenChange,
        onRejectSuccess: onSuccess,
    })

    // 🔹 mapping به فرمت قبلی UI
    const items = paymentMethodsList

    const [selectedId, setSelectedId] = useState<string | null>(null)

    useEffect(() => {
        if (!open) {
            setSelectedId(null)
            return
        }
        const first = items?.[0]
        setSelectedId(first?.id ?? null)
    }, [open, items])

    const selectedItem = useMemo(
        () => items.find((i) => i.id === selectedId) ?? null,
        [items, selectedId]
    )

    const canConfirm = Boolean(selectedItem) && !optionsLoading && !isSubmitting

    const handleConfirm = () => {
        if (!selectedItem) return

        submitRejectOrder(selectedItem.id, selectedItem)
    }

    // -------------------- UI
    // --------------------

    return (
        <>
            {/* MAIN MODAL */}
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={
                    isDesktop ? undefined : t('order-refund-choose-modal-title')
                }
                className="max-w-lg p-0"
                contentClassName="flex min-h-0 flex-col"
                desktopWidth="max-w-lg"
                desktopHeight="max-h-[90vh]"
            >
                {({ handleClose }) => (
                    <div
                        className={cn(
                            'flex w-full flex-col',
                            isDesktop ? 'max-h-[min(90vh,720px)]' : 'h-full'
                        )}
                    >
                        {/* HEADER */}
                        {isDesktop ? (
                            <div className="flex flex-col gap-3 border-b border-grayscale-100 px-6 py-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-50">
                                    <div className="flex aspect-square w-9 items-center justify-center rounded-full bg-primary-100">
                                        <Wallet2
                                            size="25"
                                            className="text-primary-600"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-1">
                                    <h2 className="text-lg font-semibold text-grayscale-950">
                                        {t('order-refund-choose-modal-title')}
                                    </h2>
                                    <p className="text-sm text-grayscale-700">
                                        {t(
                                            'order-refund-choose-modal-description'
                                        )}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="px-6 pb-4">
                                <p className="text-sm text-grayscale-700">
                                    {t('order-refund-choose-modal-description')}
                                </p>
                            </div>
                        )}

                        {/* BODY */}
                        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-4">
                            {optionsLoading ? (
                                <div className="flex justify-center py-12">
                                    <Loading />
                                </div>
                            ) : items.length === 0 ? (
                                <p className="text-center text-sm text-grayscale-600">
                                    {t('notfound-record')}
                                </p>
                            ) : (
                                <ul className="flex flex-col gap-3">
                                    {items.map((item) => {
                                        const Icon = getMethodIcon(item.type)

                                        const isSelected =
                                            selectedId === item.id &&
                                            item.enabled

                                        const isDisabled = !item.enabled

                                        return (
                                            <li key={item.id}>
                                                <button
                                                    type="button"
                                                    disabled={isDisabled}
                                                    onClick={() => {
                                                        if (!isDisabled) {
                                                            setSelectedId(
                                                                item.id
                                                            )
                                                        }
                                                    }}
                                                    className={cn(
                                                        'flex w-full items-center gap-4 rounded-2xl border p-4 text-start transition-all',
                                                        isDisabled &&
                                                            'cursor-not-allowed opacity-50 grayscale',
                                                        !isDisabled &&
                                                            isSelected &&
                                                            'border-2 border-primary-500 bg-primary-50',
                                                        !isDisabled &&
                                                            !isSelected &&
                                                            'border border-grayscale-200 bg-white hover:border-grayscale-300 hover:shadow-sm'
                                                    )}
                                                >
                                                    {/* ICON */}
                                                    <div
                                                        className={cn(
                                                            'flex h-12 w-12 shrink-0 items-center justify-center rounded-full',
                                                            isDisabled &&
                                                                'bg-grayscale-100',
                                                            !isDisabled &&
                                                                isSelected &&
                                                                'bg-primary-50',
                                                            !isDisabled &&
                                                                !isSelected &&
                                                                'bg-primary-50'
                                                        )}
                                                    >
                                                        <Icon
                                                            size={26}
                                                            className={cn(
                                                                'text-primary-600',
                                                                isDisabled &&
                                                                    'text-grayscale-500'
                                                            )}
                                                        />
                                                    </div>

                                                    {/* TEXT */}
                                                    <div className="flex-1 text-end">
                                                        <p className="text-base font-bold text-grayscale-950">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-sm text-grayscale-500">
                                                            {item.description}
                                                        </p>
                                                    </div>

                                                    {/* RADIO */}
                                                    <span>
                                                        {isSelected ? (
                                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-600">
                                                                <svg
                                                                    width="14"
                                                                    height="11"
                                                                    viewBox="0 0 12 10"
                                                                    fill="none"
                                                                    xmlns="http://www.w3.org/2000/svg"
                                                                    aria-hidden
                                                                >
                                                                    <path
                                                                        d="M1 5L4.5 8.5L11 1.5"
                                                                        stroke="white"
                                                                        strokeWidth="2"
                                                                        strokeLinecap="round"
                                                                        strokeLinejoin="round"
                                                                    />
                                                                </svg>
                                                            </span>
                                                        ) : (
                                                            <span className="flex h-5 w-5 rounded-full border-2 border-grayscale-300" />
                                                        )}
                                                    </span>
                                                </button>
                                            </li>
                                        )
                                    })}
                                </ul>
                            )}
                        </div>

                        {/* FOOTER */}
                        <div className="flex gap-3 border-t border-grayscale-100 px-6 py-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleClose}
                                className={cn(
                                    isDesktop ? 'min-w-[60px]' : 'flex-1'
                                )}
                            >
                                {t('cancel')}
                            </Button>

                            <Button
                                disabled={!canConfirm}
                                loading={isSubmitting}
                                onClick={handleConfirm}
                                className={cn(
                                    isDesktop ? 'min-w-[60px]' : 'flex-1'
                                )}
                            >
                                {t('confirm')}
                            </Button>
                        </div>
                    </div>
                )}
            </ResponsiveModal>

            {/* BANK MODAL */}
            <BankAccountDetailsModal
                open={showBankDetailsModal}
                onClose={closeBankDetailsModal}
                onSubmit={submitBankDetails}
                orderCode={orderCode}
            />

            {/* OTP MODAL */}
            <CancelOrderOTPModal
                open={showOTPModal}
                onClose={closeOTPModal}
                onSubmit={verifyOTP}
                isLoading={isVerifyingOTP}
            />
        </>
    )
}
