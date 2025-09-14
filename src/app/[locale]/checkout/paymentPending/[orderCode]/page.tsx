import { LocaleCode } from '@/hooks/useLocale'
import { redirect } from '@/navigation'
import dynamic from 'next/dynamic'

export default function page({
    params: { locale, orderCode },
}: {
    params: { locale: LocaleCode; orderCode: string }
}) {
    const HeaderMobileMinimal = dynamic(
        () =>
            import(
                '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'
            )
    )
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    const PaymentPending = dynamic(
        () => import('@/components/checkout/paymentPending')
    )
    if (orderCode)
        return (
            <div className="bg-grayscale-50">
                <AuthLayout>
                    <HeaderMobileMinimal />
                    <PaymentPending orderCode={orderCode} />
                </AuthLayout>
            </div>
        )
    redirect({ href: '/', locale: locale as string })
}
