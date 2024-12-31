'use client'
import React from 'react'

export default function Dashboard() {
    const DashboardPage = React.lazy(() => import('@/components/dashboard'))

    return (
        <React.Suspense fallback={<div>Loading...</div>}>
            <DashboardPage />
        </React.Suspense>
    )
}
