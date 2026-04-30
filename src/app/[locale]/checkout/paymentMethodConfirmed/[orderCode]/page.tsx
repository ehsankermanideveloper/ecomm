import HeaderMobileMinimal from '@/components/headers/HeaderMobileMinimal/HeaderMobileMinimal'
import dynamic from 'next/dynamic'
import { redirect } from '@/navigation'

export default function PaymentMethodConfirmedPage({
    params,
    searchParams,
}: {
    params: { locale: string; orderCode: string }
    searchParams: { method?: string }
}) {
    const { locale, orderCode } = params
    const method = searchParams?.method ?? ''

    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    const PaymentMethodConfirmed = dynamic(
        () => import('@/components/checkout/paymentMethodConfirmed'),
        { ssr: false }
    )

    if (!orderCode) {
        redirect({ href: '/', locale })
    }

    return (
        <div className="bg-grayscale-50">
            <AuthLayout>
                <HeaderMobileMinimal />
                <PaymentMethodConfirmed orderCode={orderCode} method={method} />
            </AuthLayout>
        </div>
    )
}
