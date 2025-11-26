'use client'

import { Rating } from '@/components/ui/rating'
import useReviewRating from '@/hooks/useReviewRating'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'

type Props = {
    rate?: number
    number?: number
    className?: string
    sizeStar?: string | number
    title?: string
    instanceSlug: string
}

export default function ReviewCount({
    rate,
    number,
    className,
    sizeStar,
    title,
    instanceSlug,
}: Props) {
    const dataReview = useReviewRating(instanceSlug)

    const t = useTranslations()

    if (number === 0) {
        return null
    }
    return (
        <div
            className={cn(
                'flex items-center gap-1 text-base font-normal',
                className
            )}
        >
            <Rating
                value={Number(dataReview?.result?.avg ?? rate ?? 0)}
                max={5}
                readOnly
            />
            <span className="mt-1 flex items-center gap-2">
                {dataReview?.result?.avg ?? rate?.toFixed(1) ?? 0}
                {number && (
                    <span className="whitespace-nowrap text-base text-grayscale-700">
                        ({number} {t('review')})
                    </span>
                )}
                {dataReview?.result?.total && title && (
                    <span className="text-base text-grayscale-700">
                        {title ?? dataReview?.result?.total}
                    </span>
                )}
            </span>
        </div>
    )
}
