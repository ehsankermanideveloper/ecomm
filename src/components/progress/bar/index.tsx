import React from 'react'
import s from './index.module.css'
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
    return (
        <div
            className={cn(
                'flex w-full items-center justify-between gap-2 md:w-fit',
                className
            )}
        >
            {title && (
                <span className="w-16 whitespace-nowrap text-end text-sm text-grayscale-700 lg:w-24">
                    {title}
                </span>
            )}

            <div
                className={cn(
                    'relative h-3 w-full rounded-full md:w-96',
                    classNameBar
                )}
                style={{ backgroundColor: backgroundColor ?? '#d1d5db' }}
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
            <span className="min-w-[32px] text-sm text-grayscale-700">
                {percent}%
            </span>
        </div>
    )
}
