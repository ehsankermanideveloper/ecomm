import { Children } from '@/_types'
import LayoutMobile from '@/components/mobileLayout'
import { useTranslations } from 'next-intl'
import React from 'react'

export async function generateMetadata({
    params,
}: {
    params: { locale: string }
}) {
    const t = await import(`../../../../../messages/${params.locale}.json`)

    return {
        title: t['orders'],
    }
}

export default function OrderLayout({ children }: Children) {
    const t = useTranslations()
    const OrderHeader = React.lazy(
        () => import('@/components/dashboard/order/header')
    )
    return (
        <LayoutMobile title={t('order-history')} backUrl="/dashboard">
            <React.Suspense>
                <OrderHeader />
            </React.Suspense>
            {children}
        </LayoutMobile>
    )
}
