import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
type ShowPriceType = {
    price?: FormattedPrice
    className?: string
}

export default function ShowPrice({ price, className }: ShowPriceType) {
    console.log('price', price)
    if (price?.fixed?.value || price?.fixed?.value === 0)
        return (
            <div className={cn('', className)}>
                <span>{price?.fixed?.currency?.symbol}</span>
                {price?.fixed?.value}
            </div>
        )

    if (price?.min && price?.max)
        return (
            <div
                className={cn(
                    'text-lg font-bold text-black lg:text-2xl',
                    className
                )}
            >
                From {price?.min?.currency?.symbol}
                {price?.min?.value} - {price?.max?.currency?.symbol}
                {price?.max?.value}
            </div>
        )
    return <p className="text-xs">**********</p>
}
