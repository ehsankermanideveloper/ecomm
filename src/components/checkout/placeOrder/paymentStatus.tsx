'use client'
import ContainerPrimary from '@/components/containers/primary'
import CreateStripePaymentLink from '@/components/dashboard/order/createPaymentLink/CreateStripePaymentLink'
import { SkeletonCard } from '@/components/loading/skeleton'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { ArrowLeft, Danger, Messages3, Refresh } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import OrderSummaryView from '../cart/OrderSummaryView'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import PaymentPendingSkeleton from '../paymentPending/PaymentPendingSkeleton'

import { PaymentStatusEnum } from '@/queries/order/type'
import PaymentIssueSkeleton from './PaymentIssueSkeleton'

import { PaymentStatusEnum } from '@/queries/order/type'
import PaymentIssueSkeleton from './PaymentIssueSkeleton'

export default function PaymentStatus({
    orderCode,
}: {
    orderCode: string
    className?: string
}) {
    const t = useTranslations()
    const router = useRouter()

    const { loading, result, refetch } = useOrderDetails(orderCode as string)

    if (loading) return <PaymentPendingSkeleton className="max-lg:mt-10" />

    const Buttons = () => (
        <>
            <Button
                size={'sm'}
                type="button"
                variant={'default'}
                className="w-full gap-2 lg:w-auto"
                onClick={() => router.push('/')}
            >
                <ArrowLeft
                    variant="Outline"
                    size={16}
                    className="rtl:rotate-180"
                />{' '}
                {t('go-home')}
            </Button>

            <CreateTicket
                refSubject={`${t('order-ticket')}: ${orderCode}`}
                refId={result?.id}
                refType={TicketTypeEnum.ORDER}
                trigger={
                    <Button
                        size={'sm'}
                        type="button"
                        variant={'ghost'}
                        className="w-full gap-2 bg-primary-100 text-primary-600 lg:w-auto"
                    >
                        <Messages3 variant="Outline" size={16} />{' '}
                        {t('contact-support')}
                    </Button>
                }
            />
        </>
    )

    const ResultContent = ({ handlerName }: { handlerName?: string }) => {
        // return <PaymentIssueSkeleton />
        if (
            handlerName === 'STRIPE' &&
            result?.paymentStatus === PaymentStatusEnum.PENDING
        )
            return <PaymentIssueSkeleton />
        if (handlerName === 'STRIPE' && result?.paymentStatus !== 'PAID')
            return (
                <div className="mx-auto flex max-w-[600px] flex-col gap-4 font-medium text-grayscale-700">
                    <p className="text-2xl font-bold text-error-600 lg:text-4xl">
                        {t('payment-issue–action-needed')}
                    </p>

                    <p>
                        {t(
                            'Thank-you-name-for-choosing-4Sough-Unfortunately-your-order-was-not-successful',
                            {
                                name: result?.cart?.address?.name,
                            }
                        )}
                    </p>
                    <p>
                        <strong className="text-error-600">
                            ❌ {t('payment-error')}
                        </strong>

                        <br />
                        {t(
                            'there-was-an-issue-processing-your-payment-with-the-credit-card-ending-in-cart',
                            {
                                cart: result?.paymentDetails?.online?.card
                                    ?.last4,
                            }
                        )}
                    </p>
                    <p>
                        {t(
                            'please-update-your-payment-information-to-complete-your-order'
                        )}
                    </p>

                    <p>
                        {t(
                            'if-you-need-assistance-or-have-any-questions-our-support-team-is-ready-to-help'
                        )}
                    </p>
                    <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                        <Danger />
                        <p>
                            <strong>{t('important')}</strong>
                            <br />
                            {t(
                                'if-the-payment-is-not-received-within-next-2-hours-the-order-may-be-canceled-and-future-orders-may-be-restricted'
                            )}
                        </p>
                    </div>

                    <div className="hidden items-center justify-end gap-6 lg:flex lg:flex-row">
                        <Button
                            variant="ghost"
                            className="flex w-48 flex-row justify-center gap-3 bg-primary-100 text-primary-600 hover:bg-primary-100 hover:text-primary-600"
                        >
                            <Messages3 size={'1.2rem'} /> {t('contact-support')}
                        </Button>
                        <CreateStripePaymentLink
                            variant={'default'}
                            className="flex w-48 flex-row justify-center gap-3"
                            orderCode={orderCode}
                        >
                            <Refresh size={'1.2rem'} /> {t('retry-payment')}
                        </CreateStripePaymentLink>
                    </div>
                </div>
            )
        if (handlerName === 'STRIPE' && result?.paymentStatus === 'PAID')
            return (
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                        {t('purchase-thank')}
                    </p>

                    <p>
                        {t('confirmed-thank', {
                            name: result?.cart?.address?.name,
                        })}
                    </p>
                    <p>
                        <strong className="text-grayscale-950">
                            💳 {t('Credit-Card-Payment-Confirmation')}
                        </strong>

                        <br />
                        {t(
                            'your-payment-has-been-successfully-processed-using-credit-card',
                            {
                                cart: result?.paymentDetails?.online?.card
                                    ?.last4,
                            }
                        )}
                    </p>

                    <ul className="list-inside px-4">
                        <li>{t('cash-delivery-note-4')}</li>
                    </ul>

                    <div className="hidden items-center gap-6 lg:flex">
                        <Buttons />
                    </div>
                </div>
            )
        if (handlerName === 'ON_DELIVERY')
            return (
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                        {t('purchase-thank')}
                    </p>
                    <p>
                        {t('confirmed-thank', {
                            name: result?.cart?.address?.name,
                        })}
                    </p>
                    <p>
                        <strong className="text-grayscale-950">
                            📧 {t('order-updates')}
                        </strong>{' '}
                        <br /> {t('order-updates-message')}
                    </p>

                    <div>
                        <strong className="text-grayscale-950">
                            💰 {t('cash-delivery-cod')}
                        </strong>
                        <br />
                        <ul className="list-inside list-disc px-4">
                            <li>
                                {t('cash-delivery-price-message', {
                                    price: `${
                                        result?.cart?.invoice?.total?.fixed
                                            ?.currency?.symbol
                                    } ${
                                        result?.cart?.invoice?.total?.fixed
                                            ?.value
                                    }`,
                                })}
                            </li>
                            <li>{t('cash-delivery-note-1')}</li>
                            <li>{t('cash-delivery-note-2')}</li>
                            <li>{t('cash-delivery-note-3')}</li>
                            <li>{t('cash-delivery-note-4')}</li>
                        </ul>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                        <Danger />
                        <p>
                            <strong>{t('important')}</strong>
                            <br />
                            {t('cash-delivery-important')}
                        </p>
                    </div>

                    <div className="hidden items-center gap-6 lg:flex">
                        <Buttons />
                    </div>
                </div>
            )
        return null
    }
    return (
        <ContainerPrimary className="flex flex-col gap-6 max-lg:px-0 lg:px-4 lg:py-10">
            <div className="grid grid-cols-1 gap-6 bg-white p-6 lg:grid-cols-2 lg:rounded-3xl">
                <ResultContent
                    handlerName={result?.paymentMethod?.handlerName}
                />
                <OrderSummaryView orderCode={orderCode as string} />
                <div className="flex flex-row flex-wrap items-center justify-center gap-1 lg:hidden">
                    {result?.paymentMethod?.handlerName === 'STRIPE' &&
                    result?.paymentStatus !== 'PAID' ? (
                        <div className="flex flex-row items-center justify-end gap-6">
                            <Button
                                variant="ghost"
                                className="flex w-full flex-row justify-center gap-3 bg-primary-100 text-primary-600 hover:bg-primary-100 hover:text-primary-600"
                            >
                                <Messages3 size={'1.2rem'} />{' '}
                                {t('contact-support')}
                            </Button>
                            <CreateStripePaymentLink
                                refetch={refetch}
                                variant={'default'}
                                className="flex w-full flex-row justify-center gap-3"
                                orderCode={orderCode}
                            >
                                <Refresh size={'1.2rem'} /> {t('retry-payment')}
                            </CreateStripePaymentLink>
                        </div>
                    ) : (
                        <Buttons />
                    )}
                </div>
            </div>
        </ContainerPrimary>
    )
}
