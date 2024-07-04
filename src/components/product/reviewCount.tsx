import React from 'react'
import Star from '../icons/star'

type Props = {
    rate: number
    number: number
}

export default function ReviewCount({ rate, number }: Props) {
    return (
        <div className="flex items-center gap-1 text-xs font-medium">
            <Star color="#FFC700" /> {rate}
            <span className="text-[#847379]">({number} Reviews)</span>
        </div>
    )
}
