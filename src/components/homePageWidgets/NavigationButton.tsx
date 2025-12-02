'use client'
import useDir from '@/hooks/useDir'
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
    const dir = useDir()
    const classBtn =
        ' flex aspect-square  p-[2px] items-center justify-center rounded-full shadow-lg'

    return (
        <div
            className={cn(
                'absolute bottom-3 z-50 ms-10 hidden w-full justify-start gap-2 lg:flex',
                className
            )}
            dir={dir}
        >
            <button
                type="button"
                id={prevID}
                className={`${classBtn} bg-grayscale-900 text-grayscale-200`}
                aria-label="preview slide"
            >
                <ArrowLeft2 size="1rem" className="rtl:rotate-180" />
            </button>
            <button
                type="button"
                aria-label="next slide"
                id={nextID}
                className={`${classBtn} bg-grayscale-900 text-grayscale-200`}
            >
                <ArrowRight2 size="1rem" className="rtl:rotate-180" />
            </button>
        </div>
    )
}
