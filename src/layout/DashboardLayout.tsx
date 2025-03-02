'use client'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import HeaderMobile from '@/components/mobileLayout/headerMobile'
import {
    createContext,
    Dispatch,
    SetStateAction,
    useState,
    type FC,
    type ReactNode,
} from 'react'
import AuthLayout from './AuthLayout'

interface DashboardLayoutProps {
    children: ReactNode
}

const DashboardLayout: FC<DashboardLayoutProps> = ({ children }) => {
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
