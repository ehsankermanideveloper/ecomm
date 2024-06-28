import { cn } from '@/lib/utils'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import React from 'react'

type Props = {
    nextID: string
    prevID: string
    className?: string
}
export default function CarouselNavigationButton(props: Props) {
    return (
        <div
            className={cn(
                'absolute top-1/2 z-10 flex w-full -translate-y-1/2 justify-between',
                props.className
            )}
        >
            <button
                type="button"
                id={props.prevID}
                className="-ms-5 flex aspect-square w-10 items-center justify-center rounded-full bg-white shadow-lg"
            >
                <ArrowLeft2 />
            </button>
            <button
                type="button"
                id={props.nextID}
                className="-me-5 flex aspect-square w-10 items-center justify-center rounded-full bg-white shadow-lg"
            >
                <ArrowRight2 />
            </button>
        </div>
    )
}
