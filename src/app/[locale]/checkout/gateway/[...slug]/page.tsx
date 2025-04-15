'use client'

import Stripe from '@/components/checkout/placeOrder/stripe/stripe'
import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import AuthLayout from '@/layout/AuthLayout'
import { useRouter } from '@/navigation'
import { useTranslations } from 'next-intl'

export default function Gateway({ params }: { params: { slug: string[] } }) {
    const { push } = useRouter()
    const t = useTranslations()
    const clientSecret = params?.slug?.[0]
    console.log({params})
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
