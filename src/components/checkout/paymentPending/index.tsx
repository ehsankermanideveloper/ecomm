'use client'

import ContainerPrimary from '@/components/containers/primary'

import {
    BankTransferReceiptModal,
    CreateStripePaymentLink,
} from '@/app/[locale]/dashboard/order/_components'
import { getDefaultBankTransferAmount } from '@/app/[locale]/dashboard/order/_utils/getDefaultBankTransferAmount'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import useOrderDetails from '@/queries/order/useOrderDetails'
import useSupport from '@/queries/settings/useSupport'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { ArrowLeft, Danger, ExportCurve, Messages3 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import OrderSummaryView from '../cart/OrderSummaryView'
import PaymentPendingSkeleton from './PaymentPendingSkeleton'
import Modal2 from '@/components/modals/modal2'
import { ResponsiveModal } from '@/components/modals/responsive-modal'
import useUserData from '@/queries/user/useUserData'
// import BankPaymentConfirmation from './BankPaymentConfirmation'

export default function PaymentPending({
    orderCode,
}: {
    orderCode: string
    className?: string
}) {
    const t = useTranslations()
    const { data } = useSupport()
    const { userData } = useUserData()
    const router = useRouter()

    const { loading, result, refetch } = useOrderDetails(orderCode as string)

    if (loading) return <PaymentPendingSkeleton className="max-lg:mt-10" />
    const Buttons = () => (
        <div className="flex w-full flex-col justify-start gap-2 lg:flex-row lg:justify-between lg:gap-3">
            <Button
                size={'sm'}
                type="button"
                variant={'default'}
                className="lg-w-fit w-full gap-2 max-lg:order-3"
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
                refType={TicketTypeEnum.ORDER}
                refSubject={`${t('order-ticket')}: ${orderCode}`}
                refId={result?.id}
                trigger={
                    <Button
                        size={'sm'}
                        type="button"
                        variant={'default'}
                        className="lg-w-fit w-full gap-2 bg-primary-100 text-primary-600"
                    >
                        <Messages3 variant="Outline" size={16} />{' '}
                        {t('contact-support')}
                    </Button>
                }
            />
            <ResponsiveModal
                trigger={
                    <Button
                        disabled={
                            Number(
                                result?.paymentDue?.remaining?.paymentDue?.fixed
                                    ?.value
                            ) <= 0
                        }
                        size="sm"
                        type="button"
                        variant="default"
                        className="w-full gap-2 lg:order-3 lg:w-fit"
                    >
                        <ExportCurve variant="Outline" size={16} />

                        {t('upload-receipt')}
                    </Button>
                }
                onClose={() => refetch()}
                desktopWidth="max-w-lg"
                desktopHeight="max-h-[90vh]"
            >
                {({ handleClose }) => (
                    <BankTransferReceiptModal
                        orderCode={orderCode}
                        onClose={handleClose}
                        defaultAmount={getDefaultBankTransferAmount(result)}
                    />
                )}
            </ResponsiveModal>
        </div>
    )
    return (
        <ContainerPrimary className="flex flex-col gap-6 max-lg:!px-0 lg:px-4 lg:py-10">
            <div className="grid grid-cols-1 gap-6 bg-white px-3 py-6 lg:grid-cols-2 lg:rounded-3xl lg:px-6">
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                        {t('purchase-thank')}
                    </p>
                    <p>
                        {t('purchase-person-name', {
                            name: `${userData?.firstName} ${userData?.lastName}`,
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
                            {
                                name: t('bank-name'),
                                value: data?.result?.bank?.name,
                            },
                            {
                                name: t('account-name'),
                                value: data?.result?.bank?.account?.name,
                            },
                            {
                                name: t('account-number'),
                                value: data?.result?.bank?.account?.numberAFN,
                            },
                            // {
                            //     name: t('IBAN'),
                            //     value: data?.result?.bank?.IBAN,
                            // },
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
                </div>
                <OrderSummaryView orderCode={orderCode as string} />
                <div className="flex flex-row flex-wrap items-center justify-start gap-4">
                    <Buttons />
                </div>
                {result?.paymentStatus !== 'PAID' && (
                    <div className="hidden flex-row items-center justify-end gap-6">
                        <CreateStripePaymentLink
                            refetch={refetch}
                            variant={'default'}
                            className="flex w-48 flex-row justify-center gap-3"
                            orderCode={orderCode}
                        ></CreateStripePaymentLink>
                    </div>
                )}
            </div>
        </ContainerPrimary>
    )
}
