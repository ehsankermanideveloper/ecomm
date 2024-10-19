'use client'
import React, { ReactNode } from 'react'
import BackButtonMobile from '../BackButtonMobile'
import { cn } from '@/lib/utils'

type Props = {
    title: string
    component?: ReactNode
    backLink?: string
    className?: string
}

export default function HeaderMobile({
    title,
    component,
    backLink,
    className,
}: Props) {
    return (
        <div
            className={cn(
                'sticky top-0 z-50 flex w-full items-center justify-between bg-white py-5 pb-4',
                className
            )}
        >
            <BackButtonMobile url={backLink} />

            <span className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold">
                {title}
            </span>

            <div>{component && component}</div>
        </div>
    )
}
