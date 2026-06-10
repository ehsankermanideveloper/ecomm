import { Heart, Star1, TruckFast } from 'iconsax-react'
import { Link } from '@/navigation'
import React from 'react'
import BadgeOffer from '../../ui/Badge.offer'
import PriceOffer from '../../prices/offer'
import Favorite from '../../buttons/favorite'
import ColorBullets from '../../color__bullets'
import Image from 'next/image'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'

type Props = {
    id?: string
    slug?: string
    image?: string
    colors?: string[]
    favorite?: boolean
    discount?: number
    price?: number
    formattedPrice?: FormattedPrice
    fromPrice?: number
    toPrice?: number
    reviews?: number
    currency?: string
    title?: string
    rates?: number
    shipping?: string
}

export default function CardProductSkincare(props: Props) {
    const {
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
        formattedPrice,
        toPrice,
        slug,
    } = props

    const t = useTranslations()

    return (
        <div className="relative">
            <Favorite
                place="card"
                {...{ favorite, productId: id, productSlug: slug }}
            />

            <Link
                // @ts-expect-error
                href={`/product/${id}/${title}`}
                className="relative block overflow-hidden rounded-2xl"
            >
                 <Image
                   loading="lazy"
                    src={image || ''}
                    priority={false}
                    alt=""
                    className="aspect-square w-full"
                />

                <ColorBullets colors={colors || []} />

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
                        {formattedPrice && (
                            <PriceOffer
                                formattedPrice={formattedPrice}
                                discount={discount}
                            />
                        )}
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
                    <Star1 color="#FFC700" size="1rem" />{' '}
                    <span className="text-black">{rates}</span>{' '}
                    <span className="text-[#847379]">
                        ({reviews} {t('reviews')})
                    </span>
                </div>

                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        {shipping}
                    </div>
                </div>
            </div>
        </div>
    )
}
