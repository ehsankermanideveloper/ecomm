import React from 'react'
import s from './index.module.css'

type Props = {
    title?: string
    color?: string
    backgroundColor?: string
    percent?: number
}

export default function ProgressBar({
    title,
    color,
    percent,
    backgroundColor,
}: Props) {
    return (
        <div className="flex items-center justify-between gap-2">
            {title && <span className="text-[#595D62]">{title}</span>}

            <div
                className="relative h-3 w-56 rounded-full"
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
        </div>
    )
}
