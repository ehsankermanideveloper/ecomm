'use client'

import { Rating } from '@/components/ui/rating'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'

type Props = {
    rate?: number
    number?: number
    className?: string
    sizeStar?: number
    title?: string
    instanceSlug?: string
}

export default function ReviewCount({
    rate,
    number,
    className,
    sizeStar,
    title,
    instanceSlug,
}: Props) {
    const t = useTranslations()

    return (
        <div
            className={cn(
                'flex items-center gap-1 text-base font-normal',
                className
            )}
        >
            <Rating value={rate ?? 0} max={5} readOnly size={sizeStar} />
            <span className="mt-1 flex items-center gap-2 text-nowrap">
                {!!rate && (
                    <span className="whitespace-nowrap text-base text-grayscale-700">
                        {rate}
                    </span>
                )}
                {number && number > 0 ? (
                    <span className="whitespace-nowrap text-base text-grayscale-700">
                        ({number} {t('review')})
                    </span>
                ) : null}
                {title && (
                    <span className="text-nowrap text-base text-grayscale-700">
                        {title ?? number}
                    </span>
                )}
            </span>
        </div>
    )
}
