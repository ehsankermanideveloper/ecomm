import dynamic from 'next/dynamic'
import { Suspense } from 'react'

export default function Dashboard() {
    const DashboardPage = dynamic(() => import('@/components/dashboard'), {
        ssr: false,
    })

    return (
        <Suspense>
            <DashboardPage />
        </Suspense>
    )
}
