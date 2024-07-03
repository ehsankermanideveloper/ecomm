import { Heart, Star1, TruckFast } from 'iconsax-react'
import Link from 'next/link'
import React from 'react'
import BadgeOffer from '../ui/Badge.offer'
import OfferPrice from '../offerPrice'
import Favorite from '../favorite'
import ColorBullets from '../color__bullets'

type Props = {
    id: string
    title: string
    image: string
    discount?: number
    currency?: string
    shipping?: string
    price?: number
    colors?: string[]
    retes?: number
    reviews?: number
    favorite?: boolean
    fromPrice?: number
    toPrice?: number
    locale: string | string[]
}

export default function Card({
    id,
    colors,
    currency,
    discount,
    image,
    price,
    shipping,
    title,
    favorite,
    fromPrice,
    retes,
    reviews,
    toPrice,
    locale,
}: Props) {
    return (
        <div className="relative h-[10.4375rem] w-[10.6875rem] overflow-hidden rounded-lg border border-[#CDCFD2]">
            <img src={image} alt="" className="h-full w-full" />
        </div>
    )
}
