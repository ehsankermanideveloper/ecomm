'use client'
import { cn } from '@/lib/utils'
import React from 'react'

type Props = {
    paginateID: string
    className?: string
    style?: 1 | 2
}

export default function CarouselPagination(props: Props) {
    return (
        <div
            className={cn(
                props.style == 1 ? 'pagination-style-1' : '',
                props.style == 2 ? 'pagination-style-2' : '',
                'absolute bottom-5 start-10 z-10',
                props.className
            )}
        >
            <div id={props.paginateID} />
        </div>
    )
}
