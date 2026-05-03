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
            <span className="mt-1 flex items-center gap-2">
                <span className="whitespace-nowrap text-base text-grayscale-700">
                    {title ?? Number(number) > 0
                        ? `${number} (${t('review')})`
                        : `0.0 (${t('without-comment')})`}
                </span>
            </span>
        </div>
    )
}
