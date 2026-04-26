'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import { FC, useState } from 'react'

interface IMoreLessContent {
    className?: string
    classNameLine?: string
    content?: string
}

export const MoreLessContent: FC<IMoreLessContent> = ({
    className,
    content,
    classNameLine,
}) => {
    const t = useTranslations()
    const [isMore, setIsMore] = useState<boolean>(false)

    if (!content) return

    return (
        <div className={cn('', className)}>
            <div
                className={cn(
                    'text-sm text-grayscale-700',
                    isMore ? '' : classNameLine ?? 'line-clamp-2'
                )}
                dangerouslySetInnerHTML={{
                    __html: content,
                }}
            />

            <button
                type="button"
                className="text-sm text-primary-600"
                onClick={() => setIsMore(!isMore)}
            >
                {isMore ? t('showLess') : t('showMore')}
            </button>
        </div>
    )
}
