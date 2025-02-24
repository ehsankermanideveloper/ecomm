'use client'
import React from 'react'
import { cn } from '@/lib/utils'
import Star from '@/components/icons/star'
import { useTranslations } from 'next-intl'
import useReviewRating from '@/hooks/useReviewRating'

type Props = {
    rate?: number
    number?: number
    className?: string
    sizeStar?: string | number
    title?: string
    instanceSlug:string
}

export default function ReviewCount({
    rate,
    number,
    className,
    sizeStar,
    title,
    instanceSlug
}: Props) {
    
    const dataReview = useReviewRating(instanceSlug)

    const t = useTranslations()
    return (
        number !== 0 && (
            <div
                className={cn(
                    'flex items-center gap-1 text-xs font-medium',
                    className
                )}
            >
                <Star color="#FFC700" size={sizeStar ?? '1rem'} />
                {dataReview?.result?.avg ?? rate?.toFixed(1) ?? 0}{' '}
                {number && (
                    <span className="text-font-dark">
                        ({number} {t('review')})
                    </span>
                )}
                {(dataReview?.result?.total || title) && (
                    <span className="text-font-dark">
                        {title ?? dataReview?.result?.total}
                    </span>
                )}
            </div>
        )
    )
}
