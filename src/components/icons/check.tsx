import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
    size?: number | string
    color?: string
    className?: string
}

export default function Check({ size, color, className }: Props) {
    const width = size
    const height = Number(width) / 1.25
    return (
        <svg
            viewBox="0 0 10 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={cn(className)}
            style={{ width, height }}
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M9.02735 0.208967C9.25711 0.362143 9.3192 0.672578 9.16603 0.902342L4.66603 7.65234C4.58293 7.77698 4.44834 7.8578 4.29927 7.87256C4.1502 7.88732 4.00237 7.83447 3.89645 7.72855L0.896447 4.72855C0.701184 4.53328 0.701184 4.2167 0.896447 4.02144C1.09171 3.82618 1.40829 3.82618 1.60355 4.02144L4.17229 6.59017L8.33397 0.347642C8.48715 0.117878 8.79759 0.0557908 9.02735 0.208967Z"
                fill={color ?? 'white'}
            />
        </svg>
    )
}
