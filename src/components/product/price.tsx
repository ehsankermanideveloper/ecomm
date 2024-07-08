import React from 'react'
import BadgeOffer from '../ui/Badge.offer'
import PriceOffer from '../price__offer'
import { cn } from '@/lib/utils'

type Props = {
    price: string
    discount: number
    currency: string
    className?: string
}

export default function Price({ price, discount, currency, className }: Props) {
    return (
        <div className="flex items-center gap-2">
            <span
                className={cn(
                    'text-[2rem] font-bold leading-tight text-black',
                    className
                )}
            >
                {currency}
                {price}
            </span>
            {discount && (
                <>
                    <PriceOffer
                        price={price}
                        discount={discount}
                        currency={currency}
                    />
                    <BadgeOffer discount={discount} />
                </>
            )}
        </div>
    )
}
