'use client'
import type { FC, ReactNode } from 'react'
import AuthLayout from './AuthLayout'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'

interface DashboardLayoutProps {
    children: ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
    return (
        <div className="bg-[#FAFAFA]">
            <AuthLayout>
                <ContainerPrimary className="min-h-screen p-0">
                    <div className="grid grid-cols-12 lg:gap-6 lg:py-10">
                        <div className="hidden lg:col-span-3 lg:block">
                            <DashboardSidebar />
                        </div>
                        <div className="col-span-12 h-full overflow-x-hidden lg:col-span-9">
                            {children}
                        </div>
                    </div>
                </ContainerPrimary>
            </AuthLayout>
        </div>
    )
}
export default DashboardLayout
