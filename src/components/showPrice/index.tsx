import { cn } from '@/lib/utils'
import { FormattedPrice } from '@/queries/types'
import Loading from '../loading/Loading'
type ShowPriceType = {
    price?: FormattedPrice
    className?: string
}

export default function ShowPrice(props: ShowPriceType) {
    const { price, className }=props
    if (price?.fixed?.value || price?.fixed?.value === 0)
        return (
            <div
                className={cn(
                    'flex flex-row items-center justify-start gap-1',
                    className
                )}
            >
                <span >{price?.fixed?.currency?.symbol}</span>
                <span  {...props} >{price?.fixed?.value}</span>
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
    return (
        <p className="text-xs">
            <Loading />
        </p>
    )
}
