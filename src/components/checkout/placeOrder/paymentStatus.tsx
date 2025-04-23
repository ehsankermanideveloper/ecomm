'use client'
import ContainerPrimary from '@/components/containers/primary'
import CreateStripePaymentLink from '@/components/dashboard/order/createPaymentLink/CreateStripePaymentLink'
import { SkeletonCard } from '@/components/loading/skeleton'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { ArrowLeft, Danger, Messages3 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import OrderSummaryView from '../cart/OrderSummaryView'

export default function PaymentStatus({
    orderCode,
}: {
    orderCode: string
    className?: string
}) {
    const t = useTranslations()
    const router = useRouter()
    const { locale } = useParams()

    const { loading, result } = useOrderDetails(orderCode as string)

    if (loading) return <SkeletonCard className="mx-auto" />

    const Buttons = () => (
        <>
            <Button
                type="button"
                variant={'default'}
                className="gap-2"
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
                trigger={
                    <Button
                        type="button"
                        variant={'default'}
                        className="gap-2 bg-primary-100 text-primary-600"
                    >
                        <Messages3 variant="Outline" size={16} />{' '}
                        {t('contact-support')}
                    </Button>
                }
            />
        </>
    )

    const ResultContent = ({ handlerName }: { handlerName?: string }) => {
        if (handlerName === 'STRIPE')
            return (
                <>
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
                            {result?.paymentStatus === 'PAID' ? (
                                <strong className="text-grayscale-950">
                                    💳 {t('Credit-Card-Payment-Confirmation')}
                                </strong>
                            ) : (
                                ` ❌ ${t('payment-error')}`
                            )}
                            <br />
                            {t(
                                'your-payment-has-been-successfully-processed-using-credit-card',
                                { cart: '4242' }
                            )}
                        </p>

                        <ul className="list-inside px-4">
                            <li>{t('cash-delivery-note-4')}</li>
                        </ul>

                        <div className="hidden items-center gap-6 lg:flex">
                            {result?.paymentStatus === 'PAID' ? (
                                <Buttons />
                            ) : (
                                <CreateStripePaymentLink
                                    className="mx-auto w-full max-w-[400px]"
                                    orderCode={orderCode}
                                />
                            )}
                        </div>
                    </div>
                </>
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
        <ContainerPrimary className="flex flex-col gap-6 px-0 lg:px-4 lg:py-10">
            <div className="grid grid-cols-1 gap-6 bg-white p-6 lg:grid-cols-2 lg:rounded-3xl">
                <ResultContent
                    handlerName={result?.paymentMethod?.handlerName}
                />
                <OrderSummaryView orderCode={orderCode as string} />
                <div className="flex items-center justify-center gap-6 lg:hidden">
                    <Buttons />
                </div>
            </div>
        </ContainerPrimary>
    )
}
