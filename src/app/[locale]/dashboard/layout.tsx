'use client'
import dynamic from 'next/dynamic'
import type { FC, ReactNode } from 'react'

interface layoutProps {
    children: ReactNode
}

const Layout: FC<layoutProps> = ({ children }) => {
    const DashboardLayout = dynamic(() => import('@/layout/DashboardLayout'))

    return <DashboardLayout>{children}</DashboardLayout>
}
export default Layout
