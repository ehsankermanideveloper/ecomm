import { Star1, TruckFast } from 'iconsax-react'
import { Link } from '@/navigation'
import React from 'react'
import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import PriceOffer from '@/components/prices/offer'
import BadgeOffer from '@/components/ui/Badge.offer'
import Image from '@/components/image'
import { FormattedPrice } from '@/queries/types'

type Props = {
    id: string
    slug: string
    title: string
    image: string
    discount?: number
    currency?: string
    shipping?: string
    price?: number
    formattedPrice?:FormattedPrice
    colors?: string[]
    reviews?: { avg: number; count: number }
    favorite?: boolean
    fromPrice?: number
    toPrice?: number
}

export default function Card({
    id,
    colors,
    currency,
    discount,
    image,
    price,
    title,
    fromPrice,
    reviews,
    formattedPrice,
    toPrice,
    slug,
}: Props) {
    return (
        <div className="relative">
            {/* <ButtonFavorite place="card" {...{ favorite }} /> */}

            <Link
                href={`/product/${id}/${slug}`}
                className="relative block overflow-hidden rounded-2xl"
            >
                <Image
                    src={image}
                    alt=""
                    width={360}
                    height={360}
                    className="aspect-square w-full"
                />

                <ColorBullets colors={colors} />
            </Link>

            <div className="flex flex-col gap-2.5 py-4">
                {discount && (
                    <div className="flex items-start gap-2">
                        <p className="truncate text-lg font-bold text-[#52C96C] lg:text-2xl">
                            NOW {currency}
                            {price}
                        </p>
                        <PriceOffer
                             formattedPrice={formattedPrice}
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
                    <Star1 color="#FFC700" size="1rem" />
                    <span className="text-black">
                        {reviews?.avg.toFixed(1)}
                    </span>
                    <span className="text-[#847379]">
                        ({reviews?.count} Reviews)
                    </span>
                </div>

                <div className="flex items-center gap-5">
                    {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        Free Shipping
                    </div> */}
                    {discount && <BadgeOffer discount={discount} />}
                </div>
            </div>
        </div>
    )
}
