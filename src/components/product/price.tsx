import React from 'react'
import BadgeOffer from '../ui/Badge.offer'
import PriceOffer from '../price__offer'

type Props = {
    price: string
    discount: number
    currency: string
}

export default function Price({ price, discount, currency }: Props) {
    return (
        <div className="flex items-center gap-2">
            <span className="text-[2rem] font-bold leading-tight text-black">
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
