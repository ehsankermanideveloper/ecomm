'use client'
import { Children } from '@/_types'
import Authorization from '@/components/authorization'
import ContainerPrimary from '@/components/containers/primary'
import DashboardSidebar from '@/components/dashboard/sidebar'
import React from 'react'

export default function layout({ children }: Children) {
    return (
        <div className="bg-[#FAFAFA]">
            <ContainerPrimary className="min-h-screen">
                <Authorization>
                    <div className="grid grid-cols-12 gap-6 py-10">
                        <div className="col-span-3">
                            <DashboardSidebar />
                        </div>
                        <div className="col-span-9">{children}</div>
                    </div>
                </Authorization>
            </ContainerPrimary>
        </div>
    )
}
