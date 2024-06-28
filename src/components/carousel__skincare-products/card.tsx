import { Heart, Star1, TruckFast } from 'iconsax-react'
import Link from 'next/link'
import React from 'react'
import BadgeOffer from '../ui/Badge.offer'
import OfferPrice from '../offerPrice'

type Props = {
    id: string
    image: string
    colors: string[]
    favorite: boolean
    discount?: number
    price?: number
    fromPrice?: number
    toPrice?: number
    reviews: number
    currency: string
    title: string
    rates?: number
    shipping: string
}

export default function Card({
    colors,
    currency,
    discount,
    favorite,
    id,
    image,
    price,
    rates,
    reviews,
    shipping,
    title,
    fromPrice,
    toPrice,
}: Props) {
    return (
        <>
            <Link
                href={`/product/${id}`}
                className="relative overflow-hidden rounded-2xl"
            >
                <img src={image} alt="" className="aspect-square w-full" />

                <div className="absolute start-2 top-2 flex flex-col items-center lg:start-4 lg:top-4">
                    {colors.map((color) => (
                        <div
                            key={color}
                            className="mt-0.5 aspect-square w-2.5 rounded-full lg:w-3"
                            style={{ backgroundColor: color }}
                        />
                    ))}
                    +
                </div>

                {/* favorite */}
                <div className="absolute end-2 top-2 flex aspect-square w-12 items-center justify-center rounded-full bg-white shadow-lg">
                    <Heart
                        size={24}
                        color={favorite ? '#F02D3A' : '#292D32'}
                        variant={favorite ? 'Bold' : 'Outline'}
                    />
                </div>

                {discount && (
                    <div className="absolute bottom-4 end-4">
                        <BadgeOffer discount={discount} />
                    </div>
                )}
            </Link>

            <div className="flex flex-col gap-2.5 py-4">
                {discount && (
                    <div className="flex items-start gap-2">
                        <p className="truncate text-lg font-bold text-[#52C96C] lg:text-2xl">
                            NOW {currency}
                            {price}
                        </p>
                        <OfferPrice
                            price={price}
                            currency={currency}
                            discount={discount}
                        />
                    </div>
                )}

                {fromPrice && toPrice && (
                    <div className="text-lg font-bold text-black lg:text-2xl">
                        From {currency}
                        {fromPrice} - {currency}
                        {toPrice}
                    </div>
                )}

                <p className="text-xs font-medium text-[#666465] lg:text-lg">
                    {title}
                </p>

                <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Star1 color="#FFC700" size={16} />{' '}
                    <span className="text-black">{rates}</span>{' '}
                    <span className="text-[#847379]">({reviews} Reviews)</span>
                </div>

                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size={18} />
                        {shipping}
                    </div>
                </div>
            </div>
        </>
    )
}
