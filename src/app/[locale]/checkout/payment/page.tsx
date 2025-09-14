import ContainerPrimary from '@/components/containers/primary'
import HeaderWithBackBtn from '@/components/headers/header/HeaderWithBackBtn'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['payment-method'],
    }
}

export default function Payment() {
    const t = useTranslations()

    // const PaymentPage = dynamic(() => import('@/components/checkout/payment'))
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))

    return (
        <React.Suspense>
            <AuthLayout>
                <ContainerPrimary className="relative flex flex-col gap-6 px-5 pb-20">
                    <HeaderWithBackBtn
                        urlLink={`/checkout/address`}
                        title={t('payment-method')}
                    />

                    {/* <PaymentPage className="w-full" /> */}
                </ContainerPrimary>
            </AuthLayout>
        </React.Suspense>
    )
}
