import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
    size?: number | string
    color?: string
    className?: string
}

export default function Tick({ size, color, className }: Props) {
    const width = size || 21
    const height = Number(width) / 1.105
    return (
        <svg
            viewBox="0 0 21 19"
            fill="none"
            className={cn(className)}
            style={{ width, height }}
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M18.4927 1.31677L6.55937 12.8334L3.39271 9.4501C2.80937 8.9001 1.89271 8.86677 1.22604 9.33344C0.576041 9.81677 0.392707 10.6668 0.792707 11.3501L4.54271 17.4501C4.90937 18.0168 5.54271 18.3668 6.25937 18.3668C6.94271 18.3668 7.59271 18.0168 7.95938 17.4501C8.55938 16.6668 20.0094 3.01677 20.0094 3.01677C21.5094 1.48344 19.6927 0.133436 18.4927 1.3001V1.31677Z"
                fill={color || '#3C44FF'}
            />
        </svg>
    )
}
