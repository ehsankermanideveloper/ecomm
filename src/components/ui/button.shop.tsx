import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import React from 'react'

type Props = {
    url: string
    text?: string
    className?: string
}
export default function ButtonShop(props: Props) {
    return (
        <Link
            // @ts-expect-error
            href={props.url}
            className={cn(
                'text-sm font-medium leading-tight text-black underline underline-offset-2 lg:text-base',
                props.className
            )}
        >
            {props.text ?? 'Shop Now'}
        </Link>
    )
}
