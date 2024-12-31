import type { FC, ReactNode } from 'react'
import React from 'react'

interface layoutProps {
    children: ReactNode
}

const Layout: FC<layoutProps> = ({ children }) => {
    const DashboardLayout = React.lazy(() => import('@/layout/DashboardLayout'))

    return <DashboardLayout>{children}</DashboardLayout>
}
export default Layout
