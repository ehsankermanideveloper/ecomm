import { cn } from '@/lib/utils'
import React from 'react'
type Props = {
    width?: number | string
    height?: number | string
    className?: string
    type: 'circle' | 'skeleton'
} & React.HTMLAttributes<HTMLDivElement>

export default function Loading({ color, type, className }: Props) {
    return (
        <div
            className={cn(
                'relative flex h-20 w-32 items-center justify-start overflow-hidden',
                className
            )}
        >
            {type == 'skeleton' && (
                <div className="relative flex h-full w-full items-center justify-start bg-gray-200">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-[#EDF0F2] to-transparent"></div>
                    </div>
                </div>
            )}

            {type === 'circle' && (
                <div
                    className="absolute inset-0 aspect-square h-full w-full animate-spin rounded-full border-b-2 border-t-2"
                    style={{
                        borderColor: color ?? '#3b82f6',
                    }}
                ></div>
            )}
        </div>
    )
}
