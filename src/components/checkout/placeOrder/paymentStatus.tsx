'use client'
import { SkeletonCard } from '@/components/loading/skeleton'
import { Link } from '@/navigation'
import { usePaymentStatus } from '@/queries/order/orderStatus'
import { format } from 'date-fns'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'

export default function PaymentStatus() {
    const t = useTranslations()
    const params = useParams()
    const orderCode = params?.orderCode

    const { data, isSuccess, isLoading } = usePaymentStatus(orderCode as string)

    const orderData = data?.result

    if (isLoading) return <SkeletonCard />
    if (isSuccess)
        return (
            <div className="mx-auto w-full max-w-md rounded-lg p-6 shadow-lg">
                <div className="flex justify-center">
                    <div className="rounded-full bg-green-100 p-3">
                        <svg
                            className="h-8 w-8 text-green-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>
                </div>

                <div className="mt-6 space-y-4 text-sm">
                    <div className="flex justify-between">
                        <span className="font-medium text-grayscale-400">
                            {t('order-number')}:
                        </span>
                        <Link
                            className="text-blue-500 underline"
                            // @ts-expect-error
                            href={`/dashboard/order/current/details/${orderData?.orderCode}`}
                        >
                            {orderData?.orderCode}
                        </Link>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium text-grayscale-400">
                            {t('date')}:
                        </span>
                        <span className="font-medium text-grayscale-950">
                            {orderData?.createdAt &&
                                format(
                                    new Date(orderData?.createdAt),
                                    'dd  MMM  yyyy'
                                )}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium text-grayscale-400">
                            {t('status')}:
                        </span>
                        <span className="font-medium text-green-600">
                            {t('successful')}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium text-grayscale-400">
                            {t('method')}:
                        </span>
                        <span className="font-medium text-black">
                            {orderData?.cart?.paymentMethod?.name}
                        </span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium text-grayscale-400">
                            {t('payment-amount')}:
                        </span>
                        <span className="font-medium text-black">{`$${orderData?.cart?.invoice?.total}`}</span>
                    </div>
                </div>

                <div className="mt-6">
                    <Link
                        className="text-blue-500 underline"
                        // @ts-expect-error
                        href={`/dashboard/order/current/details/${orderData?.orderCode}`}
                    >
                        <button className="w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700">
                            {t('order-visit')}
                        </button>
                    </Link>
                </div>
            </div>
        )
}
