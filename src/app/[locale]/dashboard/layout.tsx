'use client'
import DashboardLayout from '@/layout/DashboardLayout'
import type { FC, ReactNode } from 'react'

interface layoutProps {
    children: ReactNode
}

const Layout: FC<layoutProps> = ({ children }) => {
    return <DashboardLayout>{children}</DashboardLayout>
}
export default Layout
