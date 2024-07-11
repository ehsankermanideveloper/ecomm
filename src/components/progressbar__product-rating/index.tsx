import React from 'react'
import ProgressBar from '../progress__bar'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function ProgressbarProductRating({ className }: Props) {
    return (
        <div className={cn('flex flex-col items-start gap-2', className)}>
            <ProgressBar title="5 star" percent={50} />
            <ProgressBar title="4 star" percent={30} />
            <ProgressBar title="3 star" percent={90} />
            <ProgressBar title="2 star" percent={20} />
            <ProgressBar title="1 star" percent={70} />
        </div>
    )
}
