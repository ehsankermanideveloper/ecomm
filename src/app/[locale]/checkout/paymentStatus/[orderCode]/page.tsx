import { LocaleCode } from '@/hooks/useLocale'
import { redirect } from '@/navigation'
import dynamic from 'next/dynamic'

export default function Page({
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
    const PaymentStatus = dynamic(
        () => import('@/components/checkout/placeOrder/paymentStatus')
    )

    if (orderCode)
        return (
            <div className="bg-grayscale-50 pt-20 lg:pt-0">
                <AuthLayout>
                    {/* <Header mobile mobileMenu /> */}
                    <HeaderMobileMinimal />
                    <PaymentStatus
                        orderCode={orderCode as string}
                        className="mt-14"
                    />
                </AuthLayout>
            </div>
        )

    redirect({ href: '/', locale: locale as string })
}
