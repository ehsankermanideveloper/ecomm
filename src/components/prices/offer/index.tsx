import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
    price: string | number
    discount: number
    currency: string
    className?: string
}

export default function PriceOffer({
    price,
    discount,
    currency,
    className,
}: Props) {
    const discountedPrice = (Number(price) * (100 - discount)) / 100
    return discount ? (
        <span
            className={cn(
                'text-base font-medium text-[#A5A5A5] line-through',
                className
            )}
        >
            {currency}
            {discountedPrice.toFixed(2)}
        </span>
    ) : (
        ''
    )
}
