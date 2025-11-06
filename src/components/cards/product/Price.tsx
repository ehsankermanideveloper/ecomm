import { Badge } from '@/components/ui/badge'
import { FC } from 'react'
interface IPriceProps {
    symble?: string
    price?: number
    currentPrice?: number
    percentOff?: number
}

export const Price: FC<IPriceProps> = (props) => {
    return (
        <div className="flex items-center gap-2">
            <span
                className="text-sm font-bold text-grayscale-950 lg:text-2xl"
                title="price"
            >
                {props?.symble}
                {props?.price}
            </span>

            {props?.currentPrice && (
                <span className="text-xs font-medium text-grayscale-700 line-through lg:text-xl">
                    {props?.currentPrice}
                </span>
            )}

            {props?.percentOff && (
                <Badge
                    variant={'destructive'}
                    className="ms-auto text-xs font-medium"
                >
                    {props?.percentOff} off
                </Badge>
            )}
        </div>
    )
}
