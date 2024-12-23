import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import React from 'react'

type Props = {
    discount: number
    className?: string
    formattedPrice?: FormattedPrice
}

export default function PriceOffer({
    formattedPrice,
    discount,
    className,
}: Props) {
    const discountedPrice =
        (Number(formattedPrice?.fixed) * (100 - discount)) / 100
    return discount ? (
        <span
            className={cn(
                'text-base font-medium text-[#A5A5A5] line-through',
                className
            )}
        >
            {formattedPrice?.fixed?.currency?.symbol}
            {discountedPrice.toFixed(2)}
        </span>
    ) : (
        ''
    )
}
