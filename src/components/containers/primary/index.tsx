'use client'
import React from 'react'
import { Children } from '@/_types'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
} & Children

export default function ContainerPrimary(props: Props) {
    return (
        <div
            className={cn(
                'mx-auto w-full px-4 md:max-w-[80rem] 2xl:max-w-[90rem]',
                props?.className
            )}
        >
            {props?.children}
        </div>
    )
}
