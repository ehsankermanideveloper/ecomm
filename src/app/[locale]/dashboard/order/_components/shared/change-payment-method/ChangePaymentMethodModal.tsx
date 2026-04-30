'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import useDir from '@/hooks/useDir'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { useTranslations, useLocale } from 'next-intl'
import { useEffect, useMemo, useState } from 'react'
import { MoneyChange } from 'iconsax-react'
import useAvailablePaymentMethods from '@/queries/order/useAvailablePaymentMethods'
import type { ChangePaymentMethodModalProps } from './types'
import ChangePaymentMethodConfirmModal from './ChangePaymentMethodConfirmModal'

export default function ChangePaymentMethodModal({
    orderCode,
    orderDate,
    currentPaymentMethodName,
    currentPaymentType,
    totalPrice,
    remainingAmountPrice,
    open = false,
    onClose,
    onOpenChange,
    onSubmit,
}: ChangePaymentMethodModalProps) {
    const { isDesktop } = useResponsive()
    const dir = useDir()
    const t = useTranslations()
    const locale = useLocale()
    const [selectedPaymentType, setSelectedPaymentType] = useState<string>('')
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    /** When set, modal 1 will close first, then confirm modal opens with this type */
    const [confirmPaymentType, setConfirmPaymentType] = useState<string | null>(
        null
    )
    const [confirmPaymentLabel, setConfirmPaymentLabel] = useState<string>('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { items, isLoading } = useAvailablePaymentMethods(orderCode, open)

    const selectOptions = useMemo(() => {
        return items
            .filter((item) => !item.isCurrentOrderMethod && item.isAvailable)
            .map((item) => {
                const label =
                    item.translations?.[locale]?.name ?? item.name
                return {
                    value: item.handlerName,
                    label,
                }
            })
    }, [items, locale])

    useEffect(() => {
        if (!open) {
            if (confirmPaymentType) {
                setShowConfirmModal(true)
            } else {
                setSelectedPaymentType('')
                setShowConfirmModal(false)
            }
        }
    }, [open, confirmPaymentType])

    const handleSubmitClick = () => {
        if (!selectedPaymentType) return
        const option = selectOptions.find((o) => o.value === selectedPaymentType)
        setConfirmPaymentType(selectedPaymentType)
        setConfirmPaymentLabel(option?.label ?? selectedPaymentType)
        onOpenChange?.(false)
    }

    const handleConfirm = async () => {
        if (!confirmPaymentType) return
        setIsSubmitting(true)
        try {
            await onSubmit?.(confirmPaymentType)
            setShowConfirmModal(false)
            setConfirmPaymentType(null)
            setConfirmPaymentLabel('')
            setSelectedPaymentType('')
            onOpenChange?.(false)
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleCloseConfirm = () => {
        setShowConfirmModal(false)
        setConfirmPaymentType(null)
        setConfirmPaymentLabel('')
        setSelectedPaymentType('')
    }

    return (
        <>
            <ResponsiveModal
                open={open}
                onClose={onClose}
                onOpenChange={onOpenChange}
                modalName={
                    isDesktop
                        ? undefined
                        : t('order-change-payment-modal-title')
                }
                desktopWidth="max-w-[480px]"
                desktopHeight="max-h-[85vh]"
                contentClassName="flex flex-col h-full"
            >
                {({ handleClose }) => (
                    <div
                        className={cn(
                            'relative w-full',
                            !isDesktop && 'flex h-full flex-col'
                        )}
                    >
                        {/* Desktop: Header with Icon (primary blue) */}
                        {isDesktop && (
                            <div className="mb-4 flex flex-col gap-3">
                                <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-500">
                                    <MoneyChange size={24} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-lg font-semibold text-grayscale-950">
                                        {t('order-change-payment-modal-title')}
                                    </p>
                                    <p className="text-sm text-grayscale-700">
                                        {t(
                                            'order-change-payment-modal-description'
                                        )}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Content */}
                        <div
                            className={cn(
                                'flex flex-1 flex-col gap-4 overflow-y-auto',
                                !isDesktop && 'pt-4'
                            )}
                        >
                            {!isDesktop && (
                                <div className="flex flex-col gap-1">
                                    <p className="text-lg font-semibold text-grayscale-950">
                                        {t(
                                            'order-change-payment-modal-title'
                                        )}
                                    </p>
                                    <p className="text-sm text-grayscale-700">
                                        {t(
                                            'order-change-payment-modal-description'
                                        )}
                                    </p>
                                </div>
                            )}

                            {/* Order info - dashed border box */}
                            <div className="rounded-2xl border border-dashed border-grayscale-300 bg-grayscale-50 p-4">
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="flex items-center justify-between gap-1">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-order-id-label')}
                                        </Label>
                                        <p className="text-sm font-semibold text-primary-600 underline">
                                            #{orderCode}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-order-date-label')}
                                        </Label>
                                        <p
                                            className="text-sm font-semibold text-grayscale-950"
                                            dir="ltr"
                                        >
                                            {orderDate}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t(
                                                'order-current-payment-method-label'
                                            )}
                                        </Label>
                                        <p className="text-sm font-semibold text-grayscale-950">
                                            {currentPaymentMethodName || '-'}
                                        </p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t('order-total-value-label')}
                                        </Label>
                                        <ShowPrice
                                            price={totalPrice}
                                            className="text-sm font-semibold text-grayscale-950"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs text-grayscale-700">
                                            {t(
                                                'order-remaining-amount-label'
                                            )}
                                        </Label>
                                        <ShowPrice
                                            price={remainingAmountPrice}
                                            className="text-sm font-semibold text-error-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Dotted separator */}
                            <div className="border-t border-dotted border-grayscale-300" />

                            {/* Select: تغییر روش پرداخت به */}
                            <div className="space-y-2">
                                <Label className="text-sm text-grayscale-700">
                                    {t('order-change-payment-to-label')}
                                </Label>
                                <Select
                                    value={selectedPaymentType}
                                    onValueChange={setSelectedPaymentType}
                                    dir={dir}
                                    disabled={isLoading}
                                >
                                    <SelectTrigger className="text-grayscale-950">
                                        <SelectValue
                                            placeholder={
                                                isLoading
                                                    ? t('loading') || '...'
                                                    : t(
                                                          'order-change-payment-select-placeholder'
                                                      )
                                            }
                                        />
                                    </SelectTrigger>
                                    <SelectContent className="text-grayscale-950">
                                        {selectOptions.map((opt) => (
                                            <SelectItem
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Actions */}
                        <div
                            className={cn(
                                'flex items-center gap-2 px-0 py-4',
                                !isDesktop && 'border-t border-grayscale-100'
                            )}
                        >
                            <Button
                                variant="outline"
                                onClick={handleClose}
                                type="button"
                                className={cn(
                                    isDesktop ? 'flex-none px-6' : 'flex-1'
                                )}
                            >
                                {t('order-cancel-button-cancel')}
                            </Button>
                            <Button
                                type="button"
                                onClick={handleSubmitClick}
                                disabled={
                                    !selectedPaymentType || isLoading
                                }
                                className={cn(
                                    isDesktop ? 'flex-none px-6' : 'flex-1',
                                    'bg-primary-500 hover:bg-primary-600'
                                )}
                            >
                                {t('order-change-payment-method')}
                            </Button>
                        </div>
                    </div>
                )}
            </ResponsiveModal>

            <ChangePaymentMethodConfirmModal
                open={showConfirmModal}
                onOpenChange={(open) => !open && handleCloseConfirm()}
                onClose={handleCloseConfirm}
                onConfirm={handleConfirm}
                newPaymentLabel={confirmPaymentLabel}
                isSubmitting={isSubmitting}
            />
        </>
    )
}
