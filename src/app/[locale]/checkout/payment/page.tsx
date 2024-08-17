import OrderSummary from '@/components/checkout/cart/OrderSummary'
import PaymentPage from '@/components/checkout/payment'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useTranslations } from 'next-intl'
import { unstable_setRequestLocale } from 'next-intl/server'

type Props = {
    params: { locale: string }
}

export default function Payment({ params: { locale } }: Props) {
    unstable_setRequestLocale(locale)

    const t = useTranslations('Payment')

    return (
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-5 pb-20">
            <HeaderWithBackBtn
                urlLink={`/checkout/address`}
                title={t('title')}
            />
            <div className="flex w-full flex-col justify-between gap-20 lg:flex-row">
                <PaymentPage className="w-full" />
                <OrderSummary
                    url={`/checkout/gateway`}
                    className="mx-auto max-w-[430px] lg:sticky lg:top-0"
                />
            </div>
        </div>
    )
}
