'use client'
import StripeByName from '@/components/checkout/placeOrder/stripe/stripeByName'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'

export default function Gateway({ params }: { params: { slug: string[] } }) {
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    const Stripe = dynamic(
        () => import('@/components/checkout/placeOrder/stripe/stripe')
    )

    const { push } = useRouter()
    const t = useTranslations()
    const clientSecret = params?.slug?.[0]
    if (!clientSecret) push('/cart')

    if (clientSecret)
        return (
            <AuthLayout>
                <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
                    <HeaderWithBackBtn
                        urlLink={`/checkout/payment`}
                        title={t('payment-gateway')}
                    />
                    <Stripe clientSecret={clientSecret} />
                </ContainerPrimary>
            </AuthLayout>
        )
}
