'use client'
import { Children } from '@/_types'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import AuthLayout from '@/layout/AuthLayout'

export default function Layout({ children }: Children) {
    return (
        <div className="bg-[#FAFAFA]">
            <AuthLayout>
                <ContainerPrimary className="min-h-screen p-0">
                    <div className="grid grid-cols-12 lg:gap-6 lg:py-10">
                        <div className="hidden lg:col-span-3 lg:block">
                            <DashboardSidebar />
                        </div>
                        <div className="col-span-12 h-full lg:col-span-9">
                            {children}
                        </div>
                    </div>
                </ContainerPrimary>
            </AuthLayout>
        </div>
    )
}
