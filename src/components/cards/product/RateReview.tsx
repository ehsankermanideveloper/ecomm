'use client'
import Star from '@/components/icons/star'
import { Link } from '@/navigation'
import { useTranslations } from 'next-intl'
import { FC } from 'react'
interface IRateReviewProps {
    rate?: number
    reviewCount?: number
}

export const RateReview: FC<IRateReviewProps> = (props) => {
    const t = useTranslations()
    return (
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-sm">
                <span className="flex items-center gap-0.5 font-medium text-grayscale-950">
                    <Star type="bulk" /> {props?.rate}
                </span>

                <Link
                    href={{
                        pathname: '/reviews',
                    }}
                    className="pointer-events-none text-grayscale-700 underline underline-offset-4"
                >
                    ({props?.reviewCount} {t('review')})
                </Link>
            </div>
        </div>
    )
}
