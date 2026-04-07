'use client'
import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'

/** فقط برای نمایش: عدد را سه‌رقم سه‌رقم جدا می‌کند (مثلاً ۱۲۳۴۵۶۷ → ۱٬۲۳۴٬۵۶۷) */
function formatPriceDisplay(value: number | string | undefined | null): string {
    if (value === undefined || value === null) return ''
    const num = typeof value === 'string' ? parseFloat(value) : value
    if (Number.isNaN(num)) return String(value)
    const parts = num.toString().split('.')
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '٬')
    return parts.length > 1 ? parts.join('.') : parts[0]
}

type ShowPriceType = {
    price?: FormattedPrice
    className?: string
}

export default function ShowPrice(props: ShowPriceType) {
    const { price, className } = props

    const t = useTranslations()

    if (price?.afterDiscount?.value) {
        return (
            <div className="flex flex-wrap items-center gap-x-3 lg:gap-4">
                <data
                    value={price?.afterDiscount?.value}
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-semibold text-grayscale-950',
                        className
                    )}
                >
                    {price?.afterDiscount?.value}{' '}
                    {price?.afterDiscount?.currency?.symbol}
                </data>

                <data
                    value={price?.fixed?.value}
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-medium text-grayscale-700 line-through lg:font-semibold'
                    )}
                >
                    {price?.fixed?.value} {price?.fixed?.currency?.symbol}
                </data>

                {price?.discount?.precent && (
                    <Badge
                        variant={'destructive'}
                        className="inline-flex h-5 items-center gap-1 rounded-lg bg-error-600 px-1 text-[10px] font-normal text-white lg:h-7 lg:px-2 lg:text-xs"
                    >
                        <span>{price?.discount?.precent}%</span>
                        <span>{t('off')}</span>
                    </Badge>
                )}
            </div>
        )
    }

    if (price?.fixed?.value || price?.fixed?.value === 0)
        return (
            <data
                value={price?.fixed?.value}
                className={cn(
                    'flex items-center justify-start gap-1 text-grayscale-950',
                    className
                )}
            >
                {price?.fixed?.value} {price?.fixed?.currency?.symbol}
            </data>
        )

    if (price?.min && price?.max)
        return (
            <data
                value={price?.min?.value}
                className={cn('font- text-sm text-grayscale-950', className)}
            >
                {` ${price?.min?.currency?.symbol}
                ${price?.min?.value} - ${price?.max?.currency?.symbol}
                ${price?.max?.value}`}
            </data>
        )

    return (
        <div className="grid h-8 grid-cols-12 items-center gap-4">
            <Skeleton className="col-span-8 h-full" />
            {/* <Skeleton className="col-span-2 h-full" /> */}
            {/*
           <Skeleton className='col-span-3 h-full'/> */}
        </div>
    )
}
