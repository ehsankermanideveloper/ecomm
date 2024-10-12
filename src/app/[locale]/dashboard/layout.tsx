import { Children } from '@/_types'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import { redirect } from '@/navigation'
import { cookies } from 'next/headers'
import React from 'react'

export default function layout({ children }: Children) {
    const c = cookies()
    const token = c.get('accessToken')

    if (!token) redirect('/auth')

    return (
        <div className="bg-[#FAFAFA]">
            <ContainerPrimary className="min-h-screen p-0">
                {/* <Authorization> */}
                <div className="grid grid-cols-12 lg:gap-6 lg:py-10">
                    <div className="hidden lg:col-span-3 lg:block">
                        <DashboardSidebar />
                    </div>
                    <div className="col-span-12 h-full lg:col-span-9">
                        {children}
                    </div>
                </div>
                {/* </Authorization> */}
            </ContainerPrimary>
        </div>
    )
}
