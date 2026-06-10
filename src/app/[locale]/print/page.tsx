'use client'

import ShowItemProperties from '@/components/checkout/cart/components/ShowItemProperties'
import ContainerPrimary from '@/components/containers/primary'
import { ShowFieldValue } from '@/app/[locale]/dashboard/order/_components/shared'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import ShowPrice from '@/components/showPrice'
import useDir from '@/hooks/useDir'
import useQueryParams from '@/hooks/useQueryParams'
import { useRouter } from '@/navigation'
import { refreshTokenApi } from '@/queries/auth/refreshToken'
import { ResultOrder } from '@/queries/order/type'
import { Response } from '@/queries/types'
import { format } from 'date-fns'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { Fragment, useEffect, useRef, useState } from 'react'
import { useReactToPrint } from 'react-to-print'
import { toast } from 'react-toastify'

const baseUrl = process.env.NEXT_PUBLIC_API_URL

export default function Page() {
    const router = useRouter()
    const t = useTranslations()
    const dir = useDir()
    const searchQuery = useSearchParams()
    const { setParam } = useQueryParams()
    const token = searchQuery.get('accessToken') as string
    const refreshToken = searchQuery.get('refreshToken') as string
    const code = searchQuery.get('code') as string

    const contentRef = useRef<HTMLDivElement>(null)

    // تنظیمات بهبودیافته برای پرینت در موبایل
    const reactToPrintFn = useReactToPrint({
        contentRef,
        pageStyle: `
            @page {
                size: A4;
                margin: 12mm;
            }
            @media print {
                body {
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }
                /* حذف موقعیت‌های fixed/absolute که در پرینت موبایل مشکل ایجاد می‌کنند */
                .fixed, .absolute, .sticky {
                    position: static !important;
                }
                /* رفع مشکل overflow و اطمینان از نمایش کامل محتوا */
                .overflow-y-auto, .overflow-auto, .overflow-hidden {
                    overflow: visible !important;
                }
                /* اطمینان از عرض کامل محتوا در چاپ */
                .print-force-full-width {
                    width: 100% !important;
                    max-width: 100% !important;
                }
            }
        `,
    })

    const [result, setResult] = useState<ResultOrder>()

    const handlePrint = () => {
        if (contentRef.current) reactToPrintFn()
    }

    const handleCancel = () => {
        setParam([{ name: 'close', value: 'true' }])
        window.close()
    }

    useEffect(() => {
        if (!refreshToken || !code || !token) return

        refreshTokenApi().then((res) => {
            if (res.success) {
                fetch(`${baseUrl}/v1/orders/${code}`, {
                    method: 'GET',
                    headers: {
                        authorization: `Bearer ${token}`,
                    },
                })
                    .then((res) => res.json())
                    .then((data: Response<ResultOrder>) => {
                        if (data.success) {
                            setResult(data.result)
                        } else {
                            toast.error(data.snackbar?.message)
                            router.push({
                                pathname: '/',
                            })
                        }
                    })
            }
        })
    }, [token, code, refreshToken])

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-white print:static print:block">
            {result && (
                <ContainerPrimary className="!max-w-xl px-0 py-10 print:!max-w-full print:!p-0">
                    <div
                        ref={contentRef}
                        dir={dir}
                        className="relative h-full overflow-y-auto px-4 print:mx-auto print:block print:h-auto print:max-w-xl print:overflow-auto print:p-6"
                    >
                        {/* هدر مخصوص چاپ */}
                        <div className="hidden py-2 text-center text-clip print:block">
                            <h2 className="text-xl">{t('websiteName')}</h2>
                            <a
                                href="https://4sough.com"
                                className="text-primary-600 underline"
                            >
                                https://4sough.com
                            </a>
                        </div>

                        <div className="flex flex-col rounded-b-xl px-6 print:bg-transparent">
                            {/* خلاصه سفارش */}
                            <div className="flex flex-col gap-6 border-b border-gray-200 py-6 last:border-none">
                                <p className="text-xl font-bold text-grayscale-950">
                                    {t('order-summary')}
                                </p>

                                <div className="grid items-center justify-between gap-1 lg:flex">
                                    {[
                                        {
                                            name: t('order-no'),
                                            value: code,
                                        },
                                        {
                                            name: t('date-time'),
                                            value: (
                                                <ShowDateAndTime
                                                    date={result?.createdAt}
                                                    showDate
                                                    showTime
                                                />
                                            ),
                                        },
                                        {
                                            name: t('payment-method'),
                                            value: result?.paymentMethod?.name,
                                        },
                                    ].map((item) => (
                                        <Fragment key={item.name}>
                                            <div>
                                                <p className="text-xs font-medium text-grayscale-700">
                                                    {item.name}
                                                </p>
                                                <p className="text-sm font-semibold text-grayscale-950">
                                                    {item.value}
                                                </p>
                                            </div>
                                            <div className="border-s border-grayscale-200 last:border-none lg:min-h-10" />
                                        </Fragment>
                                    ))}
                                </div>
                            </div>

                            {/* آیتم‌های سفارش */}
                            <div className="flex flex-col gap-3 border-b border-gray-200 py-6 last:border-none">
                                <p className="mb-3 hidden font-bold text-grayscale-950 underline underline-offset-4 print:block">
                                    {t('order-items')}
                                </p>
                                {result?.items?.map((item) => (
                                    <section
                                        key={item.id}
                                        className="flex gap-3"
                                    >
                                         <Image
                   loading="lazy"
                                            width={100}
                                            height={100}
                                            src={
                                                item?.productInstance
                                                    ?.gallery?.[0]?.file
                                                    ?.link ?? ''
                                            }
                                            alt=""
                                            className="aspect-square w-20 rounded-lg bg-grayscale-300"
                                        />
                                        <div className="flex w-full flex-col items-start gap-2">
                                            <p className="max-w-64 truncate text-sm font-semibold text-grayscale-950 print:max-w-none">
                                                {item?.productInstance?.title}
                                            </p>
                                            <ShowItemProperties
                                                fieldsValue={
                                                    item?.productInstance
                                                        ?.fieldsValue
                                                }
                                            />
                                            <p className="text-xs font-medium text-grayscale-950">
                                                <span className="text-grayscale-700">
                                                    {t('quantity')}:{' '}
                                                </span>
                                                {item.qty}
                                            </p>
                                            <ShowPrice
                                                price={
                                                    item?.productInstance
                                                        ?.formattedPrice
                                                }
                                            />
                                        </div>
                                    </section>
                                ))}
                            </div>

                            {/* اطلاعات مالی */}
                            <div className="flex flex-col gap-4 border-b border-gray-200 py-6 last:border-none">
                                <ShowFieldValue
                                    fieldTitle={t('subtotal')}
                                    fieldValue={`${
                                        result?.cart?.invoice?.subTotal?.fixed
                                            ?.currency?.symbol
                                    } ${result?.cart?.invoice?.subTotal?.fixed?.value}`}
                                />
                                <ShowFieldValue
                                    fieldTitle={t('order-discount')}
                                    fieldValue={
                                        result?.cart?.invoice?.discount?.fixed
                                            ?.value != 0
                                            ? `-${
                                                  result?.cart?.invoice
                                                      ?.discount?.fixed
                                                      ?.currency?.symbol
                                              }${
                                                  result?.cart?.invoice
                                                      ?.discount?.fixed?.value
                                              }`
                                            : 0
                                    }
                                />
                                <ShowFieldValue
                                    fieldTitle={t('vat')}
                                    fieldValue={
                                        result?.cart?.invoice?.vat?.fixed
                                            ?.value != 0
                                            ? `${
                                                  result?.cart?.invoice?.vat
                                                      ?.fixed?.currency?.symbol
                                              } ${
                                                  result?.cart?.invoice?.vat
                                                      ?.fixed?.value
                                              }`
                                            : 0
                                    }
                                />
                                <ShowFieldValue
                                    fieldTitle={t('shipping')}
                                    fieldValue={t('free')}
                                />
                                <div className="flex justify-between text-lg font-semibold text-success-600">
                                    <span>{t('Order-Total')}</span>
                                    <span>
                                        {
                                            result?.cart?.invoice?.total?.fixed
                                                ?.currency?.symbol
                                        }{' '}
                                        {
                                            result?.cart?.invoice?.total?.fixed
                                                ?.value
                                        }
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* دکمه‌های عملیات (در چاپ مخفی می‌شوند) */}
                        <div className="sticky bottom-0 left-0 right-0 z-10 mt-4 flex w-full items-center justify-start gap-2 bg-white px-5 pt-3 print:hidden">
                            <button
                                type="button"
                                className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white"
                                onClick={handlePrint}
                            >
                                {t('print-receipt')}
                            </button>
                            <button
                                type="button"
                                className="rounded-lg bg-primary-100 px-4 py-2 text-sm font-semibold text-primary-600"
                                onClick={handleCancel}
                            >
                                {t('cancel')}
                            </button>
                        </div>
                    </div>
                </ContainerPrimary>
            )}
        </div>
    )
}