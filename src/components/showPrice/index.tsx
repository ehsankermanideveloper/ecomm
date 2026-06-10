'use client'

import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import { useFormatter, useTranslations } from 'next-intl'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'

type ShowPriceType = {
    price?: FormattedPrice
    className?: string
}

export default function ShowPrice(props: ShowPriceType) {
    const { price, className } = props

    const t = useTranslations()
    const format = useFormatter()

    const formatNumber = (value?: number | string | null) => {
        if (value === undefined || value === null) return ''

        const numberValue = typeof value === 'string' ? Number(value) : value

        if (Number.isNaN(numberValue)) return ''

        return format.number(numberValue)
    }

    if (price?.afterDiscount?.value !== undefined) {
        return (
            <div className="flex flex-wrap items-center gap-x-3 lg:gap-4">
                <div
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-semibold text-grayscale-950',
                        className
                    )}
                >
                    <span>{formatNumber(price?.afterDiscount?.value)}</span>

                    <span>{price?.afterDiscount?.currency?.symbol}</span>
                </div>

                <div
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-medium text-grayscale-700 line-through lg:font-semibold'
                    )}
                >
                    <span>{formatNumber(price?.fixed?.value)}</span>

                    <span>{price?.fixed?.currency?.symbol}</span>
                </div>

                {!!price?.discount?.precent && (
                    <Badge
                        variant="destructive"
                        className="inline-flex h-5 items-center gap-1 rounded-lg bg-error-600 px-1 text-[10px] font-normal text-white lg:h-7 lg:px-2 lg:text-xs"
                    >
                        <span>{price?.discount?.precent}%</span>

                        <span>{t('off')}</span>
                    </Badge>
                )}
            </div>
        )
    }

    if (price?.fixed?.value !== undefined) {
        return (
            <div
                className={cn(
                    'flex items-center justify-start gap-1 text-grayscale-950',
                    className
                )}
            >
                <span>{formatNumber(price?.fixed?.value)}</span>

                <span>{price?.fixed?.currency?.symbol}</span>
            </div>
        )
    }

    if (price?.min && price?.max) {
        return (
            <div className={cn('text-sm text-grayscale-950', className)}>
                <span>
                    {price?.min?.currency?.symbol}{' '}
                    {formatNumber(price?.min?.value)}
                </span>

                <span> - </span>

                <span>
                    {price?.max?.currency?.symbol}{' '}
                    {formatNumber(price?.max?.value)}
                </span>
            </div>
        )
    }

    return (
        <div className="grid h-8 grid-cols-12 items-center gap-4">
            <Skeleton className="col-span-8 h-full" />
        </div>
    )
}
