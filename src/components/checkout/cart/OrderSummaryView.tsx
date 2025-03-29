import ShowFieldValue from '@/components/dashboard/order/details/ShowFieldValue'
import Image from '@/components/image'
import ShowPrice from '@/components/showPrice'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { format } from 'date-fns'
import { toZonedTime } from 'date-fns-tz'
import { useTranslations } from 'next-intl'
import { Fragment } from 'react'

type Props = {
    orderCode: string
}

export default function OrderSummaryView({ orderCode }: Props) {
    const t = useTranslations()
    const { result } = useOrderDetails(orderCode as string)

    return (
        result && (
            <div>
                <div className="h-8 rounded-2xl bg-grayscale-200 shadow-md" />
                <div className="-mt-4 px-3">
                    <div className="flex flex-col bg-grayscale-50 px-6">
                        <div className="flex flex-col gap-6 border-b border-gray-200 py-6 last:border-none">
                            <p className="text-xl font-bold text-grayscale-950">
                                {t('order-summary')}
                            </p>

                            <div className="flex items-center justify-between">
                                {[
                                    {
                                        name: t('order-no'),
                                        value: orderCode,
                                    },
                                    {
                                        name: t('date-time'),
                                        value: result?.cart?.scheduleDate
                                            ? format(
                                                  toZonedTime(
                                                      result?.cart
                                                          ?.scheduleDate!,
                                                      'UTC'
                                                  ),
                                                  'MMM dd, yyyy - hh:mm aa'
                                              )
                                            : '',
                                    },
                                    {
                                        name: t('payment-method'),
                                        value: t('Bank-Transfer'),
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
                                        <div className="min-h-10 border-s border-grayscale-200 last:border-none" />
                                    </Fragment>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-3 border-b border-gray-200 py-6 last:border-none">
                            {result?.items?.map((item) => (
                                <section key={item.id} className="flex gap-3">
                                    <Image
                                        width={100}
                                        height={100}
                                        src={
                                            item?.product?.galleries?.[0]?.file
                                                ?.link ?? ''
                                        }
                                        alt=""
                                        className="aspect-square w-20 rounded-lg bg-grayscale-300"
                                    />
                                    <div className="flex w-full flex-col items-start gap-2">
                                        <p className="truncate text-sm font-semibold text-grayscale-950">
                                            {item?.productInstance?.title}
                                        </p>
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
                                              result?.cart?.invoice?.discount
                                                  ?.fixed?.currency?.symbol
                                          }${
                                              result?.cart?.invoice?.discount
                                                  ?.fixed?.value
                                          }`
                                        : 0
                                }
                            />
                            <ShowFieldValue
                                fieldTitle={t('vat')}
                                fieldValue={
                                    result?.cart?.invoice?.vat?.fixed?.value !=
                                    0
                                        ? `${
                                              result?.cart?.invoice?.vat?.fixed
                                                  ?.currency?.symbol
                                          } ${
                                              result?.cart?.invoice?.vat?.fixed
                                                  ?.value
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
                                    {result?.cart?.invoice?.total?.fixed?.value}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    )
}
