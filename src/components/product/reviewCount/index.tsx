'use client'
import Star from '@/components/icons/star'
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
            {[...Array(5)].map((_, index) => {
                const rating = dataReview?.result?.avg ?? rate ?? 0
                const fullStars = Math.floor(rating)
                const decimal = rating % 1

                let color = '#fff'
                let stroke = '#C9D0D8'

                if (index < fullStars) {
                    color = '#FFC700'
                    stroke = '#C69B08'
                } else if (index === fullStars && decimal > 0) {
                    // Handle partial stars
                    color = '#FFC700'
                    stroke = '#C69B08'
                }

                return (
                    <Star
                        key={index}
                        color={color}
                        stroke={stroke}
                        size={sizeStar ?? '1rem'}
                        type="outline-2"
                    />
                )
            })}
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
