'use client'
import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import Loading from '../loading/Loading'
import { useTranslations } from 'next-intl'
type ShowPriceType = {
    price?: FormattedPrice
    className?: string
}

export default function ShowPrice(props: ShowPriceType) {
    const { price, className } = props
    const t = useTranslations()

    // const text=t('from')
    if (price?.fixed?.value || price?.fixed?.value === 0)
        return (
            <div
                className={cn(
                    'flex flex-row items-center justify-start gap-1',
                    className
                )}
            >
                <span {...props}>{price?.fixed?.value}</span>
                <span>{price?.fixed?.currency?.symbol}</span>
            </div>
        )

    if (price?.min && price?.max)
        return (
            <div className={cn('text-lg font-bold text-black', className)}>
                {` ${price?.min?.currency?.symbol}
                ${price?.min?.value} - ${price?.max?.currency?.symbol}
                ${price?.max?.value}`}
            </div>
        )
    // return (
    //     <p className="text-xs">
    //         <Loading />
    //     </p>
    // )
}
