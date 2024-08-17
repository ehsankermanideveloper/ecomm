'use client'
import AddressPage from '@/components/checkout/address'
import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PageTitle from '@/components/checkout/pageTitle'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function Address({ params: { locale } }: Props) {
    unstable_setRequestLocale(locale)

    const t = useTranslations('Address')

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn urlLink={`/cart`} title={t('title')} />
            <PageTitle title="Address" />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <AddressPage className="w-full" />
                <OrderSummary
                    url={`/checkout/payment`}
                    className="relative mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
