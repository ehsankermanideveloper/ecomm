'use client'

import ResponsiveModal from '@/components/modals/responsive-modal'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { MoneyChange } from 'iconsax-react'

type ChangePaymentMethodConfirmModalProps = {
    open: boolean
    onOpenChange?: (open: boolean) => void
    onClose: () => void
    onConfirm: () => void | Promise<void>
    /** Display name of the selected payment method (from API translations) */
    newPaymentLabel: string
    /** True while the modify-payment-method API request is in progress */
    isSubmitting?: boolean
}

export default function ChangePaymentMethodConfirmModal({
    open,
    onOpenChange,
    onClose,
    onConfirm,
    newPaymentLabel,
    isSubmitting = false,
}: ChangePaymentMethodConfirmModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations()

    const confirmMessage = t('order-change-payment-confirm-message', {
        method: newPaymentLabel || '',
    })

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            onOpenChange={onOpenChange}
            modalName={
                isDesktop
                    ? undefined
                    : t('order-change-payment-confirm-title')
            }
            desktopWidth="max-w-[400px]"
            desktopHeight="max-h-[85vh]"
            contentClassName="flex flex-col"
        >
            {({ handleClose }) => (
                <div className="flex flex-col gap-4">
                    {/* Desktop: Header with Icon (money-change, primary blue) */}
                    {isDesktop && (
                        <div className="mb-2 flex flex-col gap-3">
                            <div className="-mt-2 flex h-12 w-12 items-center justify-center rounded-full border-8 border-primary-50 bg-primary-100 text-primary-500">
                                <MoneyChange size={24} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-lg font-semibold text-grayscale-950">
                                    {t('order-change-payment-confirm-title')}
                                </p>
                                <p className="text-sm text-grayscale-700">
                                    {confirmMessage}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Mobile: Title + Description */}
                    {!isDesktop && (
                        <div className="flex flex-col gap-1">
                            <p className="text-lg font-semibold text-grayscale-950">
                                {t('order-change-payment-confirm-title')}
                            </p>
                            <p className="text-sm text-grayscale-700">
                                {confirmMessage}
                            </p>
                        </div>
                    )}

                    <div className="flex items-center gap-2 pt-2">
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
                            onClick={onConfirm}
                            disabled={isSubmitting}
                            className={cn(
                                isDesktop ? 'flex-none px-6' : 'flex-1',
                                'bg-primary-500 hover:bg-primary-600'
                            )}
                        >
                            {isSubmitting
                                ? t('loading')
                                : t('order-change-payment-method')}
                        </Button>
                    </div>
                </div>
            )}
        </ResponsiveModal>
    )
}
