'use client'

import ShowDateAndTime from '@/components/ShowDateAndTime'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import type { FormattedPrice } from '@/queries/types'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { type ReactNode } from 'react'
interface BankTransferReceiptSuccessModalProps {
    open?: boolean
    onClose?: () => void
    trigger?: ReactNode
    referenceNumber?: string
    amount?: FormattedPrice
    uploadDate?: string
    className?: string
}

function BankTransferReceiptSuccessModal({
    onClose = () => {},
    referenceNumber,
    amount,
    uploadDate,
    className,
}: BankTransferReceiptSuccessModalProps) {
    const { isDesktop } = useResponsive()
    const t = useTranslations('bankTransferReceipt')

    const desktopHeaderIcon = (
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-50">
            <div className="flex aspect-square w-7 items-center justify-center rounded-full bg-success-100">
                <TickCircle size="20" className="text-success-600" />
            </div>
        </div>
    )

    const Divider = () => <div className="h-px w-full bg-grayscale-100" />

    return (
        <div
            className={cn(
                'relative w-full',
                !isDesktop && 'flex h-full flex-col'
            )}
        >
            {isDesktop && <div className="mb-4">{desktopHeaderIcon}</div>}

            <div
                className={cn(
                    'flex flex-col gap-4',
                    !isDesktop && 'flex-1 overflow-y-auto'
                )}
            >
                {isDesktop && (
                    <h2 className="text-lg font-bold text-black">
                        {t('successTitle')}
                    </h2>
                )}

                <p className="text-sm text-grayscale-700">
                    {t('successDescription')}
                </p>

                <div className="h-px bg-grayscale-100 lg:-mx-6" />

                <div className="my-6 flex flex-col gap-0">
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
                            <Divider />
                        </>
                    )}

                    {uploadDate && (
                        <>
                            <div className="flex items-center justify-between py-3">
                                <span className="text-sm font-normal text-grayscale-700">
                                    {t('uploadDateLabel')}
                                </span>
                                <span className="text-base font-semibold text-grayscale-950">
                                    <ShowDateAndTime
                                        date={uploadDate}
                                        showDate
                                        showTime
                                    />
                                </span>
                            </div>
                            <Divider />
                        </>
                    )}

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
                            <Divider />
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default BankTransferReceiptSuccessModal
