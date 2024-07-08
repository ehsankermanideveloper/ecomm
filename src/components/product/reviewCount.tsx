import React from 'react'
import Star from '../icons/star'
import { cn } from '@/lib/utils'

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
            <Star color="#FFC700" size={sizeStar ?? 16} /> {rate}
            <span className="text-[#847379]">({number} Reviews)</span>
        </div>
    )
}
