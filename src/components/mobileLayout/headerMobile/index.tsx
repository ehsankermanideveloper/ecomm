'use client'
import React, { ReactNode, useContext } from 'react'
import BackButtonMobile from '../BackButtonMobile'
import { cn } from '@/lib/utils'
import { dashboardCTX } from '@/layout/DashboardLayout'

type Props = {
    component?: ReactNode
    backLink?: string
    className?: string
}

export default function HeaderMobile({ component, className }: Props) {
    const ctx = useContext(dashboardCTX)
    return (
        <div
            className={cn(
                'sticky top-0 z-50 flex w-full items-center justify-between bg-white px-4 py-3 lg:hidden',
                className
            )}
        >
            <BackButtonMobile url={ctx?.header?.backUrl} />
            {ctx?.header?.title && (
                <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-bold lg:text-2xl rtl:translate-x-1/2">
                    {ctx?.header?.title}
                </span>
            )}

            {component && component}
        </div>
    )
}
