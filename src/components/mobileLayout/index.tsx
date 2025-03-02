'use client'
import { Children } from '@/_types'
import { dashboardCTX } from '@/layout/DashboardLayout'
import { useContext, useEffect } from 'react'
import HeaderMobile from './headerMobile'

type Props = { title: string; backUrl: string; className?: string } & Children
export default function LayoutMobile({
    title,
    backUrl,
    children,
    className,
}: Props) {
    const { setHeader } = useContext(dashboardCTX) || {}

    useEffect(() => {
        if (setHeader) setHeader({ title, backUrl })
    }, [setHeader, title, backUrl])

    return (
        <div className="flex w-full flex-col">
            <HeaderMobile />

            <div
                className={
                    'flex h-full w-full flex-col rounded-2xl bg-white px-6 py-7 pb-28 lg:py-7' +
                    className
                }
            >
                {/* <div className="hidden w-full items-center justify-between pb-4 lg:flex">
                    <span className="text-lg font-bold text-grayscale-950 lg:text-2xl">
                        {title}
                    </span>
                </div> */}
                {children}
            </div>
        </div>
    )
}
