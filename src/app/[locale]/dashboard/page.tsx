'use client'
import dynamic from 'next/dynamic'

export default function Dashboard() {
    const DashboardPage = dynamic(() => import('@/components/dashboard'))

    return <DashboardPage />
}
