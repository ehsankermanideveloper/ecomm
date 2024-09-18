import { cn } from '@/lib/utils'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import React from 'react'

type Props = {
    nextID: string
    prevID: string
    className?: string
}
export default function CarouselNavigationButton({
    nextID,
    prevID,
    className,
}: Props) {
    return (
        <div
            className={cn(
                'absolute top-1/2 z-10 hidden w-full -translate-y-1/2 justify-between lg:flex',
                className
            )}
        >
            <button
                type="button"
                id={prevID}
                className="-mb-5 -ms-5 -mt-5 flex aspect-square w-10 items-center justify-center rounded-full bg-white shadow-lg"
                aria-label="preview slide"
            >
                <ArrowLeft2 size="1.125rem" />
            </button>
            <button
                type="button"
                aria-label="next slide"
                id={nextID}
                className="-mb-5 -me-5 -mt-5 flex aspect-square w-10 items-center justify-center rounded-full bg-white shadow-lg"
            >
                <ArrowRight2 size="1.125rem" />
            </button>
        </div>
    )
}
