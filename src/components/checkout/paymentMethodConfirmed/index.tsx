'use client'

import ContainerPrimary from '@/components/containers/primary'
import { SkeletonCard } from '@/components/loading/skeleton'
import Modal2 from '@/components/modals/modal2'
import { Button } from '@/components/ui/button'
import { CreateTicket } from '@/components/ticketing'
import { ArrowLeft, Danger, ExportCurve, Messages3 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import { useParams, useRouter } from 'next/navigation'
import BankTransferReceiptModal from '@/app/[locale]/dashboard/order/_components/shared/BankTransferReceiptModal'
import { getDefaultBankTransferAmount } from '@/app/[locale]/dashboard/order/_utils/getDefaultBankTransferAmount'
import useOrderDetails from '@/queries/order/useOrderDetails'
import useSupport from '@/queries/settings/useSupport'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import OrderSummaryView from '../cart/OrderSummaryView'
import { ResponsiveModal } from '@/components/modals/responsive-modal'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type PaymentMethodConfirmedType =
    | 'BANK_TRANSFER'
    | 'STRIPE'
    | 'CASH_ON_DELIVERY'
    | string

type Props = {
    orderCode: string
    method: PaymentMethodConfirmedType
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const METHOD = {
    BANK_TRANSFER: 'BANK_TRANSFER',
    STRIPE: 'STRIPE',
    CASH_ON_DELIVERY: 'CASH_ON_DELIVERY',
    ON_DELIVERY: 'ON_DELIVERY',
} as const

function normalizeMethod(method: string, fallback?: string): string {
    const value = (method || fallback || '').toUpperCase()
    return value || METHOD.BANK_TRANSFER
}

function getBankFromSupport(
    data: ReturnType<typeof useSupport>['data']
): { bankName?: string; accountName?: string; accountNumber?: string } | null {
    const bank = data?.result?.bank
    if (!bank) return null
    return {
        bankName: bank.name,
        accountName: bank.account?.name,
        accountNumber: bank.account?.numberAFN,
    }
}

function getCodAmountFormatted(
    order: ReturnType<typeof useOrderDetails>['result']
): string {
    const total = order?.cart?.invoice?.total?.fixed
    if (!total?.value) return ''
    const value = String(total.value)
    const currencyName = total.currency?.name || total.currency?.symbol || ''
    return currencyName ? `${value} ${currencyName}` : value
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function PaymentMethodConfirmed({ orderCode, method }: Props) {
    const t = useTranslations()
    const router = useRouter()
    const params = useParams()
    const locale = (params?.locale as string) || 'fa-AF'

    const { loading, result, refetch } = useOrderDetails(orderCode)
    const { data: supportData } = useSupport()

    const normalizedMethod = normalizeMethod(method, result?.paymentType)
    const bank = getBankFromSupport(supportData)
    const orderDetailsUrl = `/${locale}/dashboard/order/${result?.orderTab ?? 'pending'}/details/${orderCode}`

    if (loading) return <SkeletonCard className="mx-auto" />

    // --- محتوای حواله بانکی
    const renderBankTransfer = () => (
        <>
            <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                {t('payment-method-confirmed-success-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-success-bank-desc')}
            </p>
            <p className="text-lg font-semibold text-grayscale-950">
                {t('payment-method-confirmed-bank-instructions-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-bank-instructions-text')}
            </p>

            <div className="flex flex-col gap-2 font-bold text-grayscale-950">
                {[
                    [t('bank-name'), bank?.bankName],
                    [t('account-name'), bank?.accountName],
                    [t('account-number'), bank?.accountNumber],
                ].map(([label, value]) => (
                    <p key={String(label)} className="flex items-center gap-2">
                        <span className="min-w-52 font-medium text-grayscale-700">
                            {label}:
                        </span>
                        {value ?? '-'}
                    </p>
                ))}
            </div>

            <div>
                <strong className="text-grayscale-950">
                    {t('important-notes')}
                </strong>
                <ul className="list-disc px-2 pt-1 text-base">
                    <li>{t('important-notes-1', { orderCode })}</li>
                    <li>{t('important-notes-2')}</li>
                    <li>{t('important-notes-3')}</li>
                    <li>{t('important-notes-4')}</li>
                </ul>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                <Danger className="flex-shrink-0" size={20} />
                <p>
                    <strong>{t('important')}</strong>
                    <br />
                    {t('important-notes-5')}
                </p>
            </div>

            <div className="flex w-full flex-col gap-2 lg:flex-row lg:gap-3">
                <Button
                    size="sm"
                    type="button"
                    variant="secondary"
                    className="w-full gap-2 lg:order-1 lg:w-fit"
                    onClick={() => router.push(orderDetailsUrl)}
                >
                    <ArrowLeft
                        variant="Outline"
                        size={16}
                        className="rtl:rotate-180"
                    />
                    {t('payment-method-confirmed-return-to-order')}
                </Button>

                <ResponsiveModal
                    trigger={
                        <Button
                            disabled={
                                Number(
                                    result?.paymentDue?.remaining?.paymentDue
                                        ?.fixed?.value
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

                <CreateTicket
                    refType={TicketTypeEnum.ORDER}
                    refSubject={`${t('order-ticket')}: ${orderCode}`}
                    refId={result?.id}
                    trigger={
                        <Button
                            size="sm"
                            type="button"
                            variant="default"
                            className="w-full gap-2 bg-primary-100 text-primary-600 lg:order-2 lg:w-fit"
                        >
                            <Messages3 variant="Outline" size={16} />
                            5456465465465465
                            {t('contact-support')}
                        </Button>
                    }
                />
            </div>
        </>
    )

    const codAmount = getCodAmountFormatted(result)
    const renderCashOnDelivery = () => (
        <>
            <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                {t('payment-method-confirmed-success-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-success-cod-desc')}
            </p>
            <div className="h-4" />
            <p className="text-lg font-semibold text-grayscale-950">
                {t('payment-method-confirmed-cod-instructions-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-cod-instructions-text', {
                    amount: codAmount || '—',
                })}
            </p>

            <div className="flex items-start gap-2.5 rounded-xl border border-yellow-500 bg-yellow-50 p-4 text-sm font-normal text-yellow-700">
                <Danger className="flex-shrink-0" size={20} />
                <p>
                    <strong>{t('important')}</strong>
                    <br />
                    {t('payment-method-confirmed-cod-alert')}
                </p>
            </div>

            <div className="flex w-full flex-col gap-2 lg:flex-row lg:gap-3">
                <Button
                    size="sm"
                    type="button"
                    variant="secondary"
                    className="w-full gap-2 lg:order-1 lg:w-fit"
                    onClick={() => router.push(orderDetailsUrl)}
                >
                    <ArrowLeft
                        variant="Outline"
                        size={16}
                        className="rtl:rotate-180"
                    />
                    {t('payment-method-confirmed-return-to-order')}
                </Button>
                <CreateTicket
                    refType={TicketTypeEnum.ORDER}
                    refSubject={`${t('order-ticket')}: ${orderCode}`}
                    refId={result?.id}
                    trigger={
                        <Button
                            size="sm"
                            type="button"
                            variant="default"
                            className="w-full gap-2 bg-primary-100 text-primary-600 lg:order-2 lg:w-fit"
                        >
                            <Messages3 variant="Outline" size={16} />
                            {t('contact-support')}
                        </Button>
                    }
                />
            </div>
        </>
    )

    // --- محتوای تشکر پس از پرداخت موفق با کارت (STRIPE)
    const stripeName = result?.cart?.address?.name || ''
    const stripeCardLast4 =
        (result?.paymentDetails as { online?: { card?: { last4?: string } } })
            ?.online?.card?.last4 ?? '۴۲۴۲'
    const renderStripeSuccess = () => (
        <>
            <p className="text-2xl font-bold text-grayscale-950 lg:text-4xl">
                {t('payment-method-confirmed-stripe-thank-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-stripe-thank-desc', {
                    name: stripeName || '—',
                })}
            </p>
            <div className="h-4" />
            <p className="text-lg font-semibold text-grayscale-950">
                {t('payment-method-confirmed-stripe-card-title')}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-stripe-card-desc', {
                    last4: stripeCardLast4,
                })}
            </p>
            <p className="text-grayscale-700">
                {t('payment-method-confirmed-stripe-support')}
            </p>

            <div className="flex w-full flex-col gap-2 lg:flex-row lg:gap-3">
                <Button
                    size="sm"
                    type="button"
                    variant="secondary"
                    className="w-full gap-2 lg:order-1 lg:w-fit"
                    onClick={() => router.push(orderDetailsUrl)}
                >
                    <ArrowLeft
                        variant="Outline"
                        size={16}
                        className="rtl:rotate-180"
                    />
                    {t('payment-method-confirmed-return-to-order')}
                </Button>
                <CreateTicket
                    refType={TicketTypeEnum.ORDER}
                    refSubject={`${t('order-ticket')}: ${orderCode}`}
                    refId={result?.id}
                    trigger={
                        <Button
                            size="sm"
                            type="button"
                            variant="default"
                            className="w-full gap-2 bg-primary-100 text-primary-600 lg:order-2 lg:w-fit"
                        >
                            <Messages3 variant="Outline" size={16} />
                            {t('contact-support')}
                        </Button>
                    }
                />
            </div>
        </>
    )

    const isCod =
        normalizedMethod === METHOD.CASH_ON_DELIVERY ||
        normalizedMethod === METHOD.ON_DELIVERY
    const content =
        normalizedMethod === METHOD.STRIPE
            ? renderStripeSuccess()
            : isCod
              ? renderCashOnDelivery()
              : renderBankTransfer()

    return (
        <ContainerPrimary className="flex flex-col gap-6 max-lg:!px-0 lg:px-4 lg:py-10">
            <div className="grid grid-cols-1 gap-6 bg-white px-3 py-6 lg:grid-cols-2 lg:rounded-3xl lg:px-6">
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    {content}
                </div>
                <OrderSummaryView orderCode={orderCode} />
            </div>
        </ContainerPrimary>
    )
}
