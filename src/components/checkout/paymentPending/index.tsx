'use client'

import ContainerPrimary from '@/components/containers/primary'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Danger, ExportCurve, Messages3 } from 'iconsax-react'
import OrderSummaryView from '../cart/OrderSummaryView'
import useOrderDetails from '@/queries/order/useOrderDetails'
import { useTranslations } from 'next-intl'
import useOrderPaymentContent from '@/queries/bankTransfer/useOrderPaymentContent'
import { useEffect } from 'react'
import Modal2 from '@/components/modals/modal2'
import BankPaymentConfirmation from './BankPaymentConfirmation'
import { useRouter } from '@/navigation'
import { CreateTicket } from '@/components/ticketing'

type Props = { orderCode: string }

export default function PaymentPending({ orderCode }: Props) {
    const router = useRouter()
    const t = useTranslations()
    const { result } = useOrderDetails(orderCode as string)
    const { data, isLoading } = useOrderPaymentContent(orderCode as string)

    const Buttons = () => (
        <>
            <Button
                type="button"
                variant={'default'}
                className="gap-2 bg-primary-100 text-primary-600"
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

            <Modal2
                component={
                    <BankPaymentConfirmation
                        className="-mt-6 h-full w-full px-4"
                        orderDate={result?.createdAt}
                        handleClose={() => {}}
                        orderCode={orderCode as string}
                    />
                }
                // open
                trigger={
                    <Button
                        type="button"
                        variant={'default'}
                        className="col-span-2 gap-2 lg:col-span-1"
                    >
                        <ExportCurve variant="Outline" size={16} />{' '}
                        {t('upload-receipt')}
                    </Button>
                }
                modalName={''}
                className="h-[92vh] px-0 lg:w-[470px]"
            />
        </>
    )
    return (
        <ContainerPrimary className="flex flex-col gap-6 px-0 lg:px-4 lg:py-10">
            <div className="grid gap-6 bg-white p-6 lg:grid-cols-2 lg:rounded-3xl">
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    <p className="text-4xl font-bold text-grayscale-950">
                        {t('purchase-thank')}
                    </p>
                    <p>
                        {t('purchase-person-name', {
                            name: result?.cart?.address?.name,
                        })}
                    </p>
                    <p>{t('purchase-recieve')}</p>
                    <p>
                        <strong className="text-grayscale-950">
                            🏦 {t('bank-transfer')}
                        </strong>{' '}
                        <br /> {t('bank-transfer-message')}
                    </p>

                    <div className="flex flex-col gap-2 font-bold text-grayscale-950">
                        {[
                            { name: t('bank-name'), value: t('azizi-bank') },
                            {
                                name: t('account-name'),
                                value: '4Sough eCommerce',
                            },
                            {
                                name: t('account-number'),
                                value: '1234-5678-9101-1121',
                            },
                            {
                                name: t('IBAN'),
                                value: 'AZIZIBAN Number',
                            },
                        ].map((item, index) => (
                            <p
                                key={`transfer-item-${index}`}
                                className="flex items-center"
                            >
                                <div className="min-w-52 font-medium text-grayscale-700">
                                    {item.name}:
                                </div>
                                {item.value}
                            </p>
                        ))}
                    </div>

                    <div>
                        <strong className="text-grayscale-950">
                            🔹 {t('important-notes')}
                        </strong>
                        <br />
                        <ul className="list-inside list-disc px-4">
                            <li>{t('important-notes-1', { orderCode })}</li>
                            <li>{t('important-notes-2')}</li>
                            <li>{t('important-notes-3')}</li>
                            <li>{t('important-notes-4')}</li>
                        </ul>
                    </div>

                    <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                        <Danger />
                        <p>
                            <strong>{t('important')}</strong>
                            <br />
                            {t('important-notes-5')}
                        </p>
                    </div>

                    <div className="hidden items-center gap-6 lg:flex">
                        <Buttons />
                    </div>
                </div>
                <OrderSummaryView orderCode={orderCode as string} />
                <div className="grid grid-cols-2 items-center justify-center gap-6 lg:hidden">
                    <Buttons />
                </div>
            </div>
        </ContainerPrimary>
    )
}
