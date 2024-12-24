import React from 'react'
import { cn } from '@/lib/utils'
import Star from '@/components/icons/star'
import { useTranslations } from 'next-intl'

type Props = {
    rate?: number
    number?: number
    className?: string
    sizeStar?: string | number
    title?: string
}

export default function ReviewCount({
    rate,
    number,
    className,
    sizeStar,
    title,
}: Props) {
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
                {rate?.toFixed(1) ?? 0}{' '}
                {number && (
                    <span className="text-font-dark">
                        ({number} {t('review')})
                    </span>
                )}
                {title && <span className="text-font-dark">{title}</span>}
            </div>
        )
    )
}
