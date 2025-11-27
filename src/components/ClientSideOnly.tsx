'use client'
import { ReactNode, useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// کامپوننت‌های client-side را dynamic import کنیم
const AppProviders = dynamic(() => import('@/appProviders'), {
    ssr: false,
    loading: () => <div>در حال بارگذاری...</div>
})

const MainLayout = dynamic(() => import('@/components/layout/mainLayout'), {
    ssr: false,
    loading: () => <div>در حال بارگذاری layout...</div>
})

const CopyRight = dynamic(() => import('@/components/footer/copyRight'), {
    ssr: false
})

interface ClientSideOnlyProps {
    children: ReactNode
    fallback?: ReactNode
}

export default function ClientSideOnly({ children, fallback = null }: ClientSideOnlyProps) {
    const [isClient, setIsClient] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setIsClient(true)
        // کمی delay برای اطمینان از بارگذاری کامل
        const timer = setTimeout(() => setIsLoading(false), 100)
        return () => clearTimeout(timer)
    }, [])
    

    // اگر هنوز در حال بارگذاری هستیم، fallback نمایش بده
    if (isLoading) {
        return <>{fallback}</>
    }

    // اگر client-side هستیم، AppProviders و MainLayout را نمایش بده
    if (isClient) {
        return (
            <AppProviders>
                <MainLayout>
                    {children}
                </MainLayout>
                <div className="hidden lg:block">
                    <CopyRight />
                </div>
            </AppProviders>
        )
    }

    // در server-side، فقط fallback نمایش بده
    return <>{fallback}</>
}