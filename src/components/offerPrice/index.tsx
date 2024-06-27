import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
    price: number
    discount: number
    currency: string
    className?: string
}

export default function OfferPrice(props: Props) {
    return (
        <span
            className={cn(
                'text-base font-medium text-[#A5A5A5] line-through',
                props.className
            )}
        >
            {props.currency}
            {Math.round((props.price * props.discount) / 100)}
        </span>
    )
}
