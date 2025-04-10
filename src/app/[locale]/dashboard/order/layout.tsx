'use client'
import { Children } from '@/_types'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'

export default function OrderLayout({ children }: Children) {
    const t = useTranslations()

    const OrderHeader = dynamic(
        () => import('@/components/dashboard/order/header'),
        {
            ssr: false,
        }
    )
    const LayoutMobile = dynamic(() => import('@/components/mobileLayout'), {
        ssr: false,
    })

    return (
        <LayoutMobile title={t('order-history')} backUrl="/dashboard">
            <OrderHeader />
            {children}
        </LayoutMobile>
    )
}
