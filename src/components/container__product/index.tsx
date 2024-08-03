import React from 'react'
import { Children } from '@/_types'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
} & Children

export default function ContainerProduct(props: Props) {
    const { children, className } = props

    return (
        <div
            className={cn(
                'mx-auto w-full max-w-[47.125rem] px-3 xl:px-0',
                className
            )}
        >
            {children}
        </div>
    )
}
