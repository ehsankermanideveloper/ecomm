import React from 'react'
import { cn } from '@/lib/utils'

type Props = {
    title?: string
    color?: string
    backgroundColor?: string
    percent?: number
    className?: string
    classNameBar?: string
}

export default function ProgressBar({
    title,
    color,
    percent,
    backgroundColor,
    className,
    classNameBar,
}: Props) {
    const raw = percent != null ? Number(percent) : 0
    const value = Math.min(100, Math.max(0, Number.isNaN(raw) ? 0 : raw))

    return (
        <div
            className={cn(
                'flex w-full items-center gap-2',
                className
            )}
        >
            {title ? (
                <span className="w-16 shrink-0 whitespace-nowrap text-end text-sm text-grayscale-700 lg:w-24">
                    {title}
                </span>
            ) : null}

            <div
                className={cn(
                    'relative h-3 min-w-[80px] flex-1 rounded-full overflow-hidden',
                    classNameBar
                )}
                style={{ backgroundColor: backgroundColor ?? '#d1d5db' }}
            >
                <div
                    className="absolute inset-y-0 start-0 h-full rounded-full transition-[width] duration-300 ease-out"
                    style={{
                        width: `${value}%`,
                        backgroundColor: color ?? '#3C44FF',
                    }}
                />
            </div>
            <span className="min-w-[2.5rem] shrink-0 text-end text-sm text-grayscale-700">
                {value}%
            </span>
        </div>
    )
}
