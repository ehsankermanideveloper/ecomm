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
        '-mb-5  -mt-5 flex aspect-square w-10 items-center justify-center rounded-full bg-white shadow-lg'

    return (
        <div
            className={cn(
                'absolute top-1/2 z-10 hidden w-full -translate-y-1/2 justify-between lg:flex',
                className
            )}
            dir={dir}
        >
            <button
                type="button"
                id={prevID}
                className={`${classBtn} -ms-5`}
                aria-label="preview slide"
            >
                <ArrowLeft2 size="1.125rem" className="rtl:rotate-180" />
            </button>
            <button
                type="button"
                aria-label="next slide"
                id={nextID}
                className={`${classBtn} -me-5`}
            >
                <ArrowRight2 size="1.125rem" className="rtl:rotate-180" />
            </button>
        </div>
    )
}
