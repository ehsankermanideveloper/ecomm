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
                'mx-auto w-full max-w-[90rem] px-2.5 xl:px-0',
                props.className
            )}
        >
            {props.children}
        </div>
    )
}
