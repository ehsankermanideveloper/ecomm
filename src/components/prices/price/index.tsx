import React from 'react'
import BadgeOffer from '../../ui/Badge.offer'
import PriceOffer from '../offer'
import { cn } from '@/lib/utils'
import ShowPrice from '@/components/showPrice'
import { FormattedPrice } from '@/queries/types'

type Props = {
    formattedPrice: FormattedPrice | undefined
    discount?: number
    className?: string
}

export default function Price({ formattedPrice, discount, className }: Props) {
    return (
        <div className={cn('flex items-center gap-2', className)}>
            <span className="font-bold text-black">
                <ShowPrice price={formattedPrice} />
            </span>
            {discount && (
                <>
                    <PriceOffer
                        formattedPrice={formattedPrice}
                        discount={discount}
                    />
                    <BadgeOffer discount={discount} />
                </>
            )}
        </div>
    )
}
