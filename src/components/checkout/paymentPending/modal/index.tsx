'use client'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { format } from 'date-fns'
import { TickCircle } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import React from 'react'

type Props = {
    handleClose?: () => void
    referenceCode?: string
    amount?: string
}

export default function BankPaymentModal({
    handleClose,
    referenceCode,
    amount,
}: Props) {
    const t = useTranslations()
    return (
        <div className="z-20">
            <div className="flex justify-center">
                <div className="flex aspect-square w-24 items-center justify-center rounded-full bg-success-100">
                    <TickCircle
                        className="text-success-500"
                        size={48}
                        variant="Bold"
                    />
                </div>
            </div>

            <div className="mt-5 border-b border-grayscale-100 pb-5 text-center">
                <p className="text-2xl font-bold text-base-black">
                    {t('upload-successfull-receipt')}
                </p>
                <p className="mt-2 text-sm text-grayscale-800">
                    {t('upload-successfull-receipt-message')}
                </p>
            </div>

            <ul>
                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">
                        {t('transaction-reference-no')}
                    </span>
                    <span>{referenceCode}</span>
                </li>

                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">
                        {t('date-uploaded')}:
                    </span>

                    <ShowDateAndTime date={new Date()} ShowDate ShowTime />
                </li>

                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">
                        {t('amount-paid')}:
                    </span>
                    <span>{amount}</span>
                </li>
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-5">
                <button
                    type="button"
                    className="flex items-center justify-center rounded-xl border border-grayscale-300 py-2 text-sm text-base-black"
                    onClick={() => handleClose?.()}
                >
                    {t('close')}
                </button>

                <button
                    type="button"
                    className="flex items-center justify-center rounded-xl border border-primary-600 bg-primary-600 py-2 text-sm text-white"
                    onClick={() => {
                        window.location.reload()
                    }}
                >
                    {t('add-new-receipt')}
                </button>
            </div>
        </div>
    )
}
