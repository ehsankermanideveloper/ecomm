'use client'
import { Children } from '@/_types'
import { ReactNode, useContext, useEffect } from 'react'
import HeaderMobile from './headerMobile'
import { dashboardCTX } from '@/appProviders'
import { cn } from '@/lib/utils'

type Props = {
    title: string | ReactNode
    backUrl?: string
    className?: string
    component?: ReactNode
} & Children
export default function LayoutMobile({
    title,
    backUrl,
    children,
    className,
    component,
}: Props) {
    const { setHeader } = useContext(dashboardCTX) || {}

    useEffect(() => {
        if (setHeader) setHeader({ title, backUrl })
    }, [setHeader, title, backUrl])

    return (
        <div className="flex w-full flex-col">
            <HeaderMobile component={component} />

            <div
                className={cn(
                    'flex h-full w-full flex-col rounded-2xl px-6 py-7 pb-28 lg:py-7',
                    className
                )}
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
