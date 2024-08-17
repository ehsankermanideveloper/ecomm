import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentGateway from '@/components/checkout/paymentGateway'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function Gateway({ params: { locale } }: Props) {
    unstable_setRequestLocale(locale)

    const t = useTranslations('Gateway')

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/payment`}
                title={t('title')}
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentGateway className="w-full" />
                <OrderSummary url="#" className="mx-auto lg:sticky" />
            </div>
        </div>
    )
}
