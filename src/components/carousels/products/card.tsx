'use  client'
import ColorBullets from '@/components/color__bullets'
import PriceOffer from '@/components/prices/offer'
import ShowPrice from '@/components/showPrice'
import BadgeOffer from '@/components/ui/Badge.offer'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { FormattedPrice } from '@/queries/types'
import { Star1, TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from '@/components/image'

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
    className?: string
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
    className,
}: Props) {
    const t = useTranslations()
    return (
        <div className={cn('relative h-full', className)}>
            {/* <ButtonFavorite place="card" {...{ favorite }} /> */}

            <Link
                // @ts-expect-error
                href={`/product/${id}/${title}`}
                className="relative flex-1 overflow-hidden rounded-2xl"
            >
                 <Image
                   loading="lazy"
                    width={200}
                    priority={false}
                    height={200}
                    w_={400}
                    h_={400}
                    sizes="(min-width: 1024px) min(268px, 25vw), (min-width: 420px) 45vw, 55vw"
                    src={image}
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

                <p className="mb-auto text-xs font-medium text-[#666465] lg:text-lg">
                    {title}
                </p>

                <div className="mt-auto flex items-center gap-1.5 text-xs font-bold">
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
