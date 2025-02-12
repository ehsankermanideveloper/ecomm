import ColorBullets from '@/components/color__bullets'
import { Link } from '@/navigation'
import type { FC } from 'react'
import { Product } from '..'

import PriceOffer from '@/components/prices/offer'
import BadgeOffer from '@/components/ui/Badge.offer'
import { cn } from '@/lib/utils'
import { Star1, TruckFast } from 'iconsax-react'
import Image from 'next/image'
import ShowPrice from '@/components/showPrice'
import { useTranslations } from 'next-intl'

interface ProductItemProps {
    product: Product
    locale: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const ProductItemVertical: FC<ProductItemProps> = ({
    product,
    locale,
    className,
    direction = 'horizontal',
}) => {
    const {
        review,
        colorOptions,
        gallery,
        instanceCount,
        formattedPrice,
        productId,
        slug,
        title,
    } = product

    const discount = undefined
    const t = useTranslations()

    return (
        <div className={cn('grid grid-cols-12 gap-4', className)}>
            <Link
                // @ts-expect-error
                href={`/product/${productId}/${slug}`}
                className={cn(
                    'relative block overflow-hidden rounded-2xl',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                {/* <Favorite {...{ favorite }} /> */}
                <Image
                    src={gallery[0]?.url ?? ''}
                    width={230}
                    priority={false}
                    height={230}
                    alt=""
                    className="aspect-square h-full w-full"
                />

                <ColorBullets colors={colorOptions} />
            </Link>

            <div
                className={cn(
                    'col-span-6 flex flex-col gap-2.5 py-4',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                {false && (
                    <div className="flex items-start gap-2">
                        <p className="truncate text-lg font-bold text-[#52C96C] lg:text-2xl">
                            NOW {'$'}
                            {20}
                        </p>
                        <PriceOffer
                            formattedPrice={{
                                fixed: {
                                    value: 26,
                                    currency: { symbol: '$', name: '' },
                                },
                            }}
                            discount={20}
                        />
                    </div>
                )}

                {/* {price && (
                    <div className="text-lg font-bold text-black lg:text-2xl">
                        From {'$'}
                        {price?.min} - {'$'}
                        {price?.max}
                    </div>
                )} */}

                {formattedPrice?.fixed ? (
                    <div className="flex items-start gap-2">
                        <p
                            className={`truncate text-lg font-bold ${discount ? 'text-[#52C96C]' : 'text-black'} lg:text-2xl`}
                        >
                            {discount && 'NOW'}{' '}
                            <ShowPrice price={formattedPrice} />
                        </p>
                        {discount && (
                            <PriceOffer
                                formattedPrice={formattedPrice}
                                discount={discount}
                            />
                        )}
                    </div>
                ) : (
                    <div className="text-lg font-bold text-black lg:text-2xl">
                        From {formattedPrice?.min?.currency?.symbol}
                        {formattedPrice?.min?.value} -{' '}
                        {formattedPrice?.max?.currency?.symbol}
                        {formattedPrice?.max?.value}
                    </div>
                )}

                <p className="line-clamp-2 flex max-w-[80%] flex-row flex-wrap text-start text-xs font-medium text-[#666465] lg:text-lg">
                    {title}
                </p>

                <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Star1 color="#FFC700" size="1rem" />{' '}
                    <span className="text-black">{review?.avg}</span>{' '}
                    <span className="text-[#847379]">
                        ({review?.count} {t('reviews')})
                    </span>
                </div>

                <div className="flex items-center gap-5">
                    {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size="1.125rem" />
                        {'shipping'}
                    </div> */}
                    {false && <BadgeOffer discount={20} />}
                </div>
            </div>
        </div>
    )
}
export default ProductItemVertical
