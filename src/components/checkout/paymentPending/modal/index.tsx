import { format } from 'date-fns'
import { TickCircle } from 'iconsax-react'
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
    return (
        <div className="">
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
                    Successful Upload of Receipt
                </p>
                <p className="mt-2 text-sm text-grayscale-800">
                    Your bank transfer receipt has been successfully uploaded.
                    We will review and update your payment status soon.
                </p>
            </div>

            <ul>
                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">
                        Transaction Reference No:
                    </span>
                    <span>{referenceCode}</span>
                </li>

                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">Date Uploaded:</span>
                    <span>{format(new Date(), 'dd/MMM/yyyy - hh:mm aa')}</span>
                </li>

                <li className="flex justify-between border-b border-gray-100 py-5 text-sm text-base-black">
                    <span className="text-grayscale-700">Amount Paid:</span>
                    <span>{amount}</span>
                </li>
            </ul>

            <div className="mt-5 grid grid-cols-2 gap-5">
                <button
                    type="button"
                    className="flex items-center justify-center rounded-xl border border-grayscale-300 py-2 text-sm text-base-black"
                    onClick={() => handleClose?.()}
                >
                    close
                </button>

                <button
                    type="button"
                    className="flex items-center justify-center rounded-xl border border-primary-600 bg-primary-600 py-2 text-sm text-white"
                    onClick={() => {
                        window.location.reload()
                    }}
                >
                    Add New Receipt
                </button>
            </div>
        </div>
    )
}
