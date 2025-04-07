'use client'
import ContainerPrimary from '@/components/containers/primary'
import { SkeletonCard } from '@/components/loading/skeleton'
import { Button } from '@/components/ui/button'
import { usePaymentStatus } from '@/queries/order/orderStatus'
import { ArrowLeft, Danger, Messages3 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import OrderSummaryView from '../cart/OrderSummaryView'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { CreateTicket } from '@/components/ticketing'
import { useRouter } from 'next/navigation'

export default function PaymentStatus({
    orderCode,
}: {
    orderCode: string
    className?: string
}) {
    const t = useTranslations()
    const router = useRouter()

    const { isLoading } = usePaymentStatus(orderCode as string)
    const { result } = useOrderDetails(orderCode as string)

    if (isLoading) return <SkeletonCard className="mx-auto" />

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
    return (
        <ContainerPrimary className="flex flex-col gap-6 px-0 lg:px-4 lg:py-10">
            <div className="grid grid-cols-1 gap-6 bg-white p-6 lg:grid-cols-2 lg:rounded-3xl">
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
                <OrderSummaryView orderCode={orderCode as string} />
                <div className="flex items-center justify-center gap-6 lg:hidden">
                    <Buttons />
                </div>
            </div>
        </ContainerPrimary>
    )
}
