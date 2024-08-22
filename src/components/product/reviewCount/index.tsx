import React from 'react'
import { cn } from '@/lib/utils'
import Star from '@/components/icons/star'

type Props = {
    rate: number
    number: number
    className?: string
    sizeStar?: string | number
}

export default function ReviewCount({
    rate,
    number,
    className,
    sizeStar,
}: Props) {
    return (
        <div
            className={cn(
                'flex items-center gap-1 text-xs font-medium',
                className
            )}
        >
            <Star color="#FFC700" size={sizeStar ?? 16} />{' '}
            {rate?.toFixed(1) ?? 0}
            <span className="text-font-dark">({number ?? 0} Reviews)</span>
        </div>
    )
}
