import { Heart, Star1, TruckFast } from 'iconsax-react'
import { Link } from '@/navigation'
import React from 'react'
import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import PriceOffer from '@/components/prices/offer'
import BadgeOffer from '@/components/ui/Badge.offer'
import Image from 'next/image'
import { FormattedPrice } from '@/queries/types'
import ShowPrice from '@/components/showPrice'
import { useTranslations } from 'next-intl'

type Props = {
    id: string
    title: string
    image: string
    discount?: number
    currency?: string
    shipping?: string
    price?: number
    formattedPrice?: FormattedPrice
    colors?: string[]
    rates?: number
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
    formattedPrice,
    shipping,
    title,
    favorite,
    fromPrice,
    rates,
    reviews,
    toPrice,
    locale,
}: Props) {
    const t = useTranslations()
    return (
        <div className="relative block">
            {/* favorite */}
            <ButtonFavorite place="card"  {...{ favorite }} />

            <Link
                // @ts-expect-error
                href={`/${locale}/product/${id}/${title}`}
                className="relative block overflow-hidden rounded-2xl"
            >
                 <Image
                   loading="lazy"
                    width={200}
                    height={200}
                    src={image}
                    priority={false}
                    alt=""
                    className="aspect-square w-full"
                />

                <ColorBullets colors={colors || []} />
            </Link>

            <div className="flex flex-col gap-2.5 py-4">
                {discount && (
                    <div className="flex items-start gap-2">
                        <p className="truncate text-lg font-bold text-[#52C96C] lg:text-2xl">
                            NOW <ShowPrice price={formattedPrice} />
                        </p>
                        {formattedPrice && discount && (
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
                    {discount && <BadgeOffer discount={discount} />}
                </div>
            </div>
        </div>
    )
}
