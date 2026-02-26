'use client'

import { Button } from '@/components/ui/button'
import ResponsiveModal from '@/components/modals/responsive-modal'
import { TickCircle } from 'iconsax-react'
import useResponsive from '@/lib/useResponsive'
import { ReactNode, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import ShowPrice from '@/components/showPrice'
import { FormattedPrice } from '@/queries/types'

/**
 * BankTransferReceiptSuccessModal - Success modal after uploading bank transfer receipt
 *
 * Desktop (~lg):
 * - ~400px centered Dialog modal
 * - TickCircle icon at top (aligned)
 * - Title below icon (left-aligned)
 * - Description
 * - Full divider
 * - Key-value pairs with dividers
 * - Full divider    
 * - Close button (not full width)
 *
 * Mobile (<lg):
 * - Full-screen Drawer
 * - Similar structure adapted for mobile
 */
interface BankTransferReceiptSuccessModalProps {
    open?: boolean
    onClose?: () => void
    trigger?: ReactNode
    referenceNumber?: string
    amount?: FormattedPrice
    uploadDate?: string
    className?: string
}

// Inner component to avoid re-renders affecting the form
function SuccessFormContent({
    isDesktop,
    referenceNumber,
    amount,
    uploadDate,
    handleClose,
    t,
}: {
    isDesktop: boolean
    referenceNumber?: string
    amount?: FormattedPrice
    uploadDate?: string
    handleClose: () => void
    t: ReturnType<typeof useTranslations<'bankTransferReceipt'>>
}) {
    // Desktop header with icon (like Modal2)
    const desktopHeader = useMemo(
        () => (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50">
                <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-success-100">
                    <TickCircle size="20" className="text-success-600" />
                </div>
            </div>
        ),
        []
    )

    return (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {/* Desktop: Header with Icon */}
            {isDesktop && <div className="mb-4">{desktopHeader}</div>}

            {/* Content */}
            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {/* Title - Desktop: below header, Mobile: in drawer header */}
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('successTitle')}
                    </h2>
                )}

                {/* Description */}
                <p className="text-sm text-grayscale-700">
                    {t('successDescription')}
                </p>

                {/* Full Divider after description */}
                <div className="-mx-2 lg:-mx-6 h-px bg-grayscale-100" />
                {/* Key-Value Pairs */}
            <div className="my-6 flex flex-col gap-3">
                {/* Reference Number */}
                {referenceNumber && (
                    <>
                        <div className="flex items-center justify-between py-3">
                            <span className="text-sm font-normal text-grayscale-700">
                                {t('referenceNumberLabel')}
                            </span>
                            <span className="text-base font-semibold text-grayscale-950">
                                {referenceNumber}
                            </span>
                        </div>
                        <div className="h-px w-full bg-grayscale-100" />
                    </>
                )}

                {/* Upload Date */}
                {uploadDate && (
                    <>
                        <div className="flex items-center justify-between py-3">
                            <span className="text-sm font-normal text-grayscale-700">
                                {t('uploadDateLabel')}
                            </span>
                            <span className="text-base font-semibold text-grayscale-950">
                                {uploadDate}
                            </span>
                        </div>
                        <div className="h-px w-full bg-grayscale-100" />
                    </>
                )}

                {/* Amount */}
                {amount && (
                    <>
                        <div className="flex items-center justify-between py-3">
                            <span className="text-sm font-normal text-grayscale-700">
                                {t('amountLabel')}
                            </span>
                            <ShowPrice
                                price={amount}
                                className="text-base font-semibold text-grayscale-950"
                            />
                        </div>
                        <div className="h-px w-full bg-grayscale-100" />
                    </>
                )}
            </div>
            </div>

            

            {/* Full Divider at the end */}
            <div className="-mx-6 h-px bg-grayscale-100" />

            {/* Actions */}
            <div
                className={cn(
                    'pt-4',
                    !isDesktop && 'border-t border-grayscale-100 p-4'
                )}
            >
                <Button variant="outline" onClick={handleClose}>
                    {t('close')}
                </Button>
            </div>
        </div>
    )
}

export function BankTransferReceiptSuccessModal({
    open,
    onClose,
    trigger,
    referenceNumber,
    amount,
    uploadDate,
    className,
}: BankTransferReceiptSuccessModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations('bankTransferReceipt')

    return (
        <ResponsiveModal
            open={open}
            onClose={onClose}
            trigger={trigger}
            modalName={isDesktop ? undefined : t('successTitle')}
            className={className}
            contentClassName="flex flex-col h-full"
        >
            {({ handleClose }) => (
                <SuccessFormContent
                    isDesktop={isDesktop}
                    referenceNumber={referenceNumber}
                    amount={amount}
                    uploadDate={uploadDate}
                    handleClose={handleClose}
                    t={t}
                />
            )}
        </ResponsiveModal>
    )
}

export default BankTransferReceiptSuccessModal
