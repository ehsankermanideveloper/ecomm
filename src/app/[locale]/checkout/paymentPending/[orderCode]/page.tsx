'use client'
import PageTitle from '@/components/checkout/pageTitle'
import ContainerPrimary from '@/components/containers/primary'
import { ShoppingCart } from 'iconsax-react'
import { useParams } from 'next/navigation'

import BankPaymentConfirmation from '@/components/checkout/paymentPending/BankPaymentConfirmation'
import ShowFieldValue from '@/components/dashboard/order/details/ShowFieldValue'
import Modal2 from '@/components/modals/modal2'
import ShowPrice from '@/components/showPrice'
import { Button } from '@/components/ui/button'
import useLoading from '@/hooks/useLoading'
import AuthLayout from '@/layout/AuthLayout'
import useOrderPaymentContent from '@/queries/bankTransfer/useOrderPaymentContent'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { format } from 'date-fns'
import Image from 'next/image'
import { Fragment, useEffect, useState } from 'react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

export default function page() {
    const { orderCode, locale } = useParams()
    const t = useTranslations()
    const { setLoading } = useLoading()
    const [showPaymentConformationForm, setShowPaymentConformationForm] =
        useState<boolean>(false)

    const { data, isLoading } = useOrderPaymentContent(orderCode as string)
    const { result } = useOrderDetails(orderCode as string)

    useEffect(() => {
        setLoading(isLoading)
    }, [isLoading])

    const ShowBankTransferStructure = () => {
        return (
            <div className="-mt-6 flex max-w-lg flex-col justify-start gap-4">
                <div className="flex aspect-square w-12 items-center justify-center rounded-full bg-primary-100">
                    <ShoppingCart className="h-8 w-8 rounded-full bg-primary-200 p-1 text-primary-600" />
                </div>
                <div className="flex flex-col items-start justify-start gap-0 text-lg font-semibold text-grayscale-950">
                    {t('Order-Pending-Payment')}
                    <span className="text-sm text-grayscale-700">
                        {t('order')}
                        <span className="text-primary-600 underline">
                            #{orderCode}
                        </span>{' '}
                        {t(
                            'is-Received-and-Awaiting-Payment-Confirmation-Our-bank-info-is-as-follows'
                        )}
                    </span>
                </div>
                <div className="flex flex-row flex-wrap items-center justify-start gap-1 text-base font-semibold leading-6 text-grayscale-950">
                    {`1 . ${t('Please-transfer-the-total-amount-of')}`}
                    <ShowPrice
                        className="w-fit"
                        price={{
                            fixed: result?.cart?.invoice?.total?.fixed,
                        }}
                    />
                    {t('to-the-following-bank-account')}
                </div>

                <section className="flex flex-col gap-2 rounded-2xl bg-grayscale-50 p-4">
                    <ShowFieldValue
                        fieldTitle={`${t('Account-Name')} : `}
                        fieldValue=" شرکت تجارتی چهارسوق"
                    />
                    <ShowFieldValue
                        fieldTitle={`${t('Account-Number')} :`}
                        fieldValue="2123154984765141321"
                    />
                    <ShowFieldValue
                        fieldTitle={`${t('Bank-Name')} :`}
                        fieldValue="Afghanistan International Bank (AIB)"
                    />
                    <ShowFieldValue
                        fieldTitle="IBAN :"
                        fieldValue="56431321546"
                    />
                    <ShowFieldValue
                        fieldTitle="SWIFT/BIC:"
                        fieldValue="AIBSWIFT"
                    />
                </section>
                <div className="inline text-base font-semibold leading-6 text-grayscale-950">
                    {`2 . ${t('Please-include-your-order-number')} (#${orderCode}) ${t('as-the-payment-reference-to-ensure-we-can-match-your-payment-to-your-order')}.`}
                </div>
                <div className="h-[1px] w-full bg-grayscale-300" />
                <div className="inline text-base leading-6 text-grayscale-700">
                    <strong className="text-grayscale-950">{`${t('Attention')}:`}</strong>{' '}
                    {t(
                        'After-you-have-made-the-transfer-please-send-us-the-transfer-details-and-copy-of-the-transfer-slip-through-the-form-on-the-right-to-process-your-order'
                    )}
                </div>
                <div className="flex flex-row items-center justify-start gap-3">
                    <Link
                        href={`/${locale}/dashboard/order/1/details/${result?.orderCode}`}
                    >
                        <Button variant="outline">
                            {t('View-Order-details')}
                        </Button>
                    </Link>
                    <Button
                        variant="default"
                        onClick={() => setShowPaymentConformationForm(true)}
                    >
                        {t('Submit-Bank-Receipt')}
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <AuthLayout>
            <ContainerPrimary className="my-5 flex flex-col gap-6">
                <Modal2
                    component={
                        showPaymentConformationForm ? (
                            <BankPaymentConfirmation
                                className="-mt-6"
                                orderDate={result?.createdAt}
                                handleClose={() => {}}
                                orderCode={orderCode as string}
                            />
                        ) : (
                            ShowBankTransferStructure
                        )
                    }
                    open
                    trigger=""
                    modalName={''}
                    className="h-fit max-h-[90%] max-w-fit"
                />
                <PageTitle title="Order Submit Successfully" />

                <section className="grid max-w-sm grid-cols-12 gap-2 overflow-hidden rounded-2xl border border-grayscale-300 p-2">
                    <Image
                        priority={false}
                        width={100}
                        height={100}
                        src={
                            result?.items?.[0]?.product?.galleries?.[0]?.file
                                ?.link ?? ''
                        }
                        alt=""
                        className="col-span-3 h-20 w-20 overflow-hidden rounded-2xl bg-grayscale-300"
                    />
                    <div className="col-span-9 flex w-full flex-col items-start justify-between">
                        <div className="flex w-full flex-row items-center justify-between gap-2">
                            <p className="max-w-40 truncate text-base text-grayscale-950 lg:text-xl">
                                {result?.items?.[0]?.productInstance?.title}{' '}
                                <Link
                                    href={'/cart'}
                                    className="text-primary-600 underline"
                                >
                                    {(result?.items?.length ?? 0) > 1 &&
                                        `+${(result?.items?.length ?? 0) - 1}More`}
                                </Link>
                            </p>
                            <ShowPrice
                                price={
                                    result?.items?.[0]?.productInstance
                                        ?.formattedPrice
                                }
                            />
                        </div>
                        <div className="flex flex-row flex-wrap gap-2">
                            {result?.items?.[0]?.productInstance?.fieldsValue?.map(
                                (field, index) =>
                                    index > 3 ? null : (
                                        <Fragment key={field?.id}>
                                            {index > 0 && (
                                                <div className="my-auto flex h-4 w-[1px] bg-grayscale-300" />
                                            )}
                                            <ShowFieldValue
                                                key={field?.id}
                                                className="text-xs"
                                                fieldTitle={field?.field?.name}
                                                fieldValue={field?.value}
                                            />
                                        </Fragment>
                                    )
                            )}
                        </div>
                    </div>
                </section>
                <section className="flex w-full max-w-sm flex-col gap-4">
                    <ShowFieldValue
                        fieldTitle="Order Status:"
                        fieldValue={
                            <span className="rounded-2xl border border-success-500 bg-success-100 px-3 py-1 text-success-500">
                                Successful
                            </span>
                        }
                        className=""
                    />
                    <ShowFieldValue
                        fieldTitle="Payment Method:"
                        fieldValue={result?.paymentMethod?.name}
                        className=""
                    />
                    <ShowFieldValue
                        fieldTitle="Order Date:"
                        fieldValue={
                            result?.createdAt &&
                            format(result?.createdAt, 'dd.MMM.yyyy')
                        }
                        className=""
                    />
                    <ShowFieldValue
                        fieldTitle="Order Number:"
                        fieldValue={
                            <Link
                                href={`/${locale}/dashboard/order/1/details/${result?.orderCode}`}
                            >
                                {result?.orderCode}
                            </Link>
                        }
                        className=""
                    />
                    <ShowFieldValue
                        fieldTitle="Amount Payable:"
                        fieldValue={
                            <ShowPrice price={result?.cart?.invoice?.total} />
                        }
                        className=""
                    />
                </section>
            </ContainerPrimary>
        </AuthLayout>
    )
}
