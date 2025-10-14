'use client'
import useLocale from '@/hooks/useLocale'
import { cn } from '@/lib/utils'
import { ArrowLeft, ArrowRight } from 'iconsax-react'
import { useRouter } from 'next/navigation'
import React from 'react'

type Props = {
    route?: string
    className?: string
}

export default function ButtonBack({ route, className }: Props) {
    const router = useRouter()
    const { locale } = useLocale()

    const handleBack = () => {
        if (route) router.push(route ?? '/')
        else router.back()
    }
    return (
        <button
            type="button"
            onClick={handleBack}
            className={cn(
                'flex aspect-square w-12 items-center justify-center rounded-full bg-white',
                className
            )}
           
        >
            {locale?.direction === 'ltr' ? (
                <ArrowLeft size="1.5rem" />
            ) : (
                <ArrowRight size="1.5rem" />
            )}
        </button>
    )
}
