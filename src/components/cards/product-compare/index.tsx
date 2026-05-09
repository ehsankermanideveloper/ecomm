import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import PriceOffer from '@/components/prices/offer'
import BadgeOffer from '@/components/ui/Badge.offer'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { Star1 } from 'iconsax-react'
import { type CardProductCompare } from './type'
import { useTranslations } from 'next-intl'

export default function CardProductCompare(props: CardProductCompare) {
    const {
        id,
        colors,
        discount,
        image,
        title,
        rates,
        reviews,
        className,
        formattedPrice,
    } = props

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
                    width={360}
                    height={360}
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
                            NOW {formattedPrice?.fixed?.currency?.symbol}
                            {formattedPrice?.fixed?.value}
                        </p>
                        {formattedPrice && (
                            <PriceOffer
                                formattedPrice={formattedPrice}
                                discount={discount}
                            />
                        )}
                    </div>
                )}

                {formattedPrice?.max && formattedPrice?.min && (
                    <div className="text-lg font-bold text-black lg:text-2xl">
                        From {formattedPrice?.min?.currency?.symbol}
                        {formattedPrice?.min?.value} -{' '}
                        {formattedPrice?.max?.currency?.symbol}
                        {formattedPrice?.max?.value}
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
                    {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        Free shipping
                    </div> */}
                    {discount && <BadgeOffer discount={discount} />}
                </div>
            </div>
        </div>
    )
}
