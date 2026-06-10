'use client'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import { type FC, type ReactNode } from 'react'

interface DashboardLayoutProps {
    children: ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
    return (
        <div className="bg-[#FAFAFA]">
            <ContainerPrimary className="relative min-h-screen max-lg:px-0">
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
    )
}
export default DashboardLayout
