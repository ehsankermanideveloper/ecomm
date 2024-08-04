import React from 'react'
import BadgeOffer from '../ui/Badge.offer'
import PriceOffer from '../price__offer'
import { cn } from '@/lib/utils'

type Props = {
    price: string
    discount?: number
    currency: string
    className?: string
}

export default function Price({ price, discount, currency, className }: Props) {
    return (
        <div className={cn('flex items-center gap-2', className)}>
            <span className="font-bold text-black">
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
