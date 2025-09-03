import React from 'react'
import s from './index.module.css'
import { cn } from '@/lib/utils'

type Props = {
    title?: string
    color?: string
    backgroundColor?: string
    percent?: number
    width?: number | string
    height?: number
    className?: string
}

export default function ProgressBar({
    title,
    color,
    percent,
    backgroundColor,
    width,
    height,
    className,
}: Props) {
    return (
        <div
            className={cn('flex items-center justify-between gap-2', className)}
        >
            {title && (
                <span className="w-24 text-end text-sm text-grayscale-700">
                    {title}
                </span>
            )}

            <div
                className="relative h-3 rounded-full"
                style={{
                    backgroundColor: backgroundColor ?? '#d1d5db',
                    width: width ?? 434,
                    height: height ?? 12,
                }}
            >
                <div
                    className="absolute start-0 top-0 h-full"
                    style={{
                        width: `${percent ?? 50}%`,
                    }}
                >
                    <div
                        className={`h-full w-full rounded-full ${s.animation}`}
                        style={{
                            backgroundColor: `${color ?? '#3570DB'}`,
                        }}
                    />
                </div>
            </div>
            <span className="text-sm text-grayscale-700">{percent}%</span>
        </div>
    )
}
