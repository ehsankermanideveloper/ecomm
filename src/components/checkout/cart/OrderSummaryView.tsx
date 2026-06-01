import { ShowFieldValue } from '@/app/[locale]/dashboard/order/_components/shared'
import Image from '@/components/image'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import ShowPrice from '@/components/showPrice'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { useTranslations } from 'next-intl'
import { Fragment } from 'react'
import ShowItemProperties from './components/ShowItemProperties'

type Props = {
    orderCode: string
}

export default function OrderSummaryView({ orderCode }: Props) {
    const t = useTranslations()
    const { result } = useOrderDetails(orderCode as string)

    return (
        result && (
            <div>
                <div className="h-8 rounded-2xl bg-grayscale-200 shadow-md print:hidden" />
                <div className="-mt-4 px-2">
                    <div className="flex flex-col rounded-b-xl bg-grayscale-50 px-6 print:bg-transparent">
                        <div className="flex flex-col gap-6 border-b border-gray-200 py-6 last:border-none">
                            <p className="text-xl font-bold text-grayscale-950">
                                {t('order-summary')}
                            </p>

                            <div className="grid items-center justify-between gap-1 lg:flex">
                                {[
                                    {
                                        name: t('order-no'),
                                        value: orderCode,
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
                        <div className="flex flex-col gap-3 overflow-hidden border-b border-grayscale-200 py-6 last:border-none">
                            <p className="mb-3 hidden font-bold text-grayscale-950 underline underline-offset-4 print:block">
                                {t('order-items')}
                            </p>
                            {result?.items?.map((item) => (
                                <section
                                    key={item.id}
                                    className="flex items-start gap-3"
                                >
                                     <Image
                   loading="lazy"
                                        width={100}
                                        height={100}
                                        src={
                                            item?.productInstance?.gallery?.[0]
                                                ?.file?.link ?? ''
                                        }
                                        alt=""
                                        className="aspect-square w-20 rounded-lg bg-grayscale-300"
                                    />
                                    <div className="relative flex w-full flex-col items-start gap-2">
                                        <p className="relative max-w-44 font-yakanEnNum overflow-hidden truncate text-xs font-semibold text-grayscale-950 lg:text-sm print:max-w-none">
                                            {`${item?.product?.name}  ${t('code')} ${item?.product?.code}`}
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
                        <div className="flex flex-col gap-4 border-b border-gray-200 py-6 last:border-none">
                            <ShowFieldValue
                                fieldTitle={t('subtotal')}
                                fieldValue={
                                    <div className="flex gap-1 text-sm">
                                        <span>
                                            {
                                                result?.cart?.invoice?.subTotal
                                                    ?.fixed?.currency?.symbol
                                            }
                                        </span>
                                        <span>
                                            {
                                                Number(
                                                    result?.cart?.invoice
                                                        ?.subTotal?.fixed?.value
                                                ).toLocaleString()
                                            }
                                        </span>
                                    </div>
                                }
                            />
                            <ShowFieldValue
                                fieldTitle={t('order-discount')}
                                fieldValue={
                                    result?.cart?.invoice?.discount?.fixed
                                        ?.value != 0 ? (
                                        <div className="flex gap-1 text-sm">
                                            <span>
                                                {
                                                    result?.cart?.invoice
                                                        ?.discount?.fixed
                                                        ?.currency?.symbol
                                                }
                                            </span>
                                            <span>
                                                {
                                                    -Number(
                                                        result?.cart?.invoice
                                                            ?.discount?.fixed
                                                            ?.value || 0
                                                    ).toLocaleString()
                                                }
                                            </span>
                                        </div>
                                    ) : (
                                        0
                                    )
                                }
                            />
                            <ShowFieldValue
                                fieldTitle={t('vat')}
                                fieldValue={
                                    result?.cart?.invoice?.vat?.fixed?.value !=
                                    0 ? (
                                        <div className="flex gap-1 text-sm">
                                            <span>
                                                {
                                                    result?.cart?.invoice?.vat
                                                        ?.fixed?.currency
                                                        ?.symbol
                                                }
                                            </span>
                                            <span>
                                                {
                                                    Number(
                                                        result?.cart?.invoice
                                                            ?.vat?.fixed
                                                            ?.value || 0
                                                    ).toLocaleString()
                                                }
                                            </span>
                                        </div>
                                    ) : (
                                        0
                                    )
                                }
                            />
                            <ShowFieldValue
                                fieldTitle={t('shipping')}
                                fieldValue={
                                    result.cart?.invoice?.shipmentAndHandling
                                        ?.fixed?.value &&
                                    Number(
                                        result.cart?.invoice
                                            ?.shipmentAndHandling?.fixed?.value
                                    ) > 0 ? (
                                        <div className="flex gap-1 text-sm">
                                            <span>
                                                {
                                                    result.cart?.invoice
                                                        ?.shipmentAndHandling
                                                        ?.fixed?.currency
                                                        ?.symbol
                                                }
                                            </span>
                                            <span>
                                                {
                                                    Number(
                                                        result.cart?.invoice
                                                            ?.shipmentAndHandling
                                                            ?.fixed?.value || 0
                                                    ).toLocaleString()
                                                }
                                            </span>
                                        </div>
                                    ) : (
                                        0
                                    )
                                    // <ShowPrice
                                    //     price={
                                    //         result.cart?.invoice
                                    //             ?.shipmentAndHandling
                                    //     }
                                    // />
                                }
                            />
                            <div className="flex justify-between text-lg font-semibold text-success-600">
                                <span>{t('Order-Total')}</span>
                                <span>
                                    {Number(
                                        result?.cart?.invoice?.total?.fixed
                                            ?.value
                                    ).toLocaleString()}{' '}
                                    {
                                        result?.cart?.invoice?.total?.fixed
                                            ?.currency?.symbol
                                    }
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    )
}
