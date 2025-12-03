'use client'

import { ReactNode } from 'react'
import dynamic from 'next/dynamic'

// تغییر مهم: ssr: true (یا حذف آپشن ssr: false)
// این باعث می‌شود children در سرور هم رندر شوند و صفحه محصول به HTML برسد.

const AppProviders = dynamic(() => import('@/appProviders'), {
    ssr: true,
})

const MainLayout = dynamic(() => import('@/components/layout/mainLayout'), {
    ssr: true,
})

type Props = {
    children: ReactNode
    fallback?: ReactNode
}

export default function ClientShell({ children }: Props) {
    return (
        <AppProviders>
            <MainLayout>{children}</MainLayout>
        </AppProviders>
    )
}
