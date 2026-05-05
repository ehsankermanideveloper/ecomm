'use client'
import DashboardLayout from '@/layout/DashboardLayout'
import { useRouter } from '@/navigation'
import useUserData from '@/queries/user/useUserData'
import type { FC, ReactNode } from 'react'

interface layoutProps {
    children: ReactNode
}

const Layout: FC<layoutProps> = ({ children }) => {
    const { userData } = useUserData()
    const { replace } = useRouter()

    if (!userData) replace('/')
    return <DashboardLayout>{children}</DashboardLayout>
}
export default Layout
