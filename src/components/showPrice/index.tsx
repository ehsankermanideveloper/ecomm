'use client'
import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'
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
                <div
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-semibold text-grayscale-950',
                        className
                    )}
                >
                    <span>{price?.afterDiscount?.value.toLocaleString()}</span>
                    <span>{price?.afterDiscount?.currency?.symbol}</span>
                </div>

                <div
                    className={cn(
                        'flex items-center justify-start gap-1 text-sm font-medium text-grayscale-700 line-through lg:font-semibold'
                    )}
                >
                    <span>{price?.fixed?.value.toLocaleString()}</span>
                    <span>{price?.fixed?.currency?.symbol}</span>
                </div>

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
            <div
                className={cn(
                    'flex items-center justify-start gap-1 text-grayscale-950',
                    className
                )}
            >
                <span {...props}>{Number(price?.fixed?.value).toLocaleString()}</span>
                <span>{price?.fixed?.currency?.symbol}</span>
            </div>
        )

    if (price?.min && price?.max)
        return (
            <div className={cn('font- text-sm text-grayscale-950', className)}>
                {` ${price?.min?.currency?.symbol}
                ${price?.min?.value} - ${price?.max?.currency?.symbol}
                ${price?.max?.value}`}
            </div>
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
