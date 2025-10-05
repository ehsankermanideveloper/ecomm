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
        ' flex aspect-square  p-1 items-center justify-center rounded-full shadow-lg'

    return (
        <div
            className={cn(
                'hidden lg:flex absolute bottom-3   ms-10  z-50  w-full  justify-start gap-5',
                className
            )}
            dir={dir}
        >
            <button
                type="button"
                id={prevID}
                className={`${classBtn}  bg-grayscale-900 text-grayscale-200`}
                aria-label="preview slide"
            >
                <ArrowLeft2 size="1.3rem" className="rtl:rotate-180" />
            </button>
            <button
                type="button"
                aria-label="next slide"
                id={nextID}
                className={`${classBtn}  bg-grayscale-900 text-grayscale-200`}
            >
                <ArrowRight2 size="1.3rem" className="rtl:rotate-180" />
            </button>
        </div>
    )
}
