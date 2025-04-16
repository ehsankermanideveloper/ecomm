'use client'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import dynamic from 'next/dynamic'
import { type FC, type ReactNode } from 'react'

interface DashboardLayoutProps {
    children: ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
    const AuthLayout = dynamic(() => import('@/layout/AuthLayout'))
    return (
        <AuthLayout>
            <div className="bg-[#FAFAFA]">
                <ContainerPrimary className="relative min-h-screen p-0">
                    <div className="grid flex-1 grid-cols-12 lg:gap-6 lg:py-10">
                        <div className="hidden lg:col-span-3 lg:block">
                            <DashboardSidebar />
                        </div>
                        <div className="col-span-12 flex lg:col-span-9">
                            {children}
                        </div>
                    </div>
                </ContainerPrimary>
            </div>
        </AuthLayout>
    )
}
export default DashboardLayout
