import type { FC } from 'react'
import { Product } from '..'
import Favorite from '@/components/button__favorite'
import { Link } from '@/navigation'
import ColorBullets from '@/components/color__bullets'

import { Star1, TruckFast } from 'iconsax-react'
import BadgeOffer from '@/components/ui/Badge.offer'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import PriceOffer from '@/components/price__offer'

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
        colors,
        favorite,
        id,
        image,
        title,
        discount,
        currency,
        price,
        rate,
        reviews,
        shipping,
        fromPrice,
        toPrice,
    } = product
    return (
        <div className={cn('grid grid-cols-12 gap-4', className)}>
            <Link
                href={`/${locale}/product/${id}/${title}`}
                className={cn(
                    'relative block overflow-hidden rounded-2xl',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                <Favorite {...{ favorite }} />
                <Image
                    src={image}
                    width={230}
                    height={230}
                    alt=""
                    className="aspect-square h-full w-full"
                />

                <ColorBullets colors={colors} />
            </Link>

            <div
                className={cn(
                    'col-span-6 flex flex-col gap-2.5 py-4',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                {discount && (
                    <div className="flex items-start gap-2">
                        <p className="truncate text-lg font-bold text-[#52C96C] lg:text-2xl">
                            NOW {currency}
                            {price}
                        </p>
                        <PriceOffer
                            price={String(price)}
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

                <p className="line-clamp-2 flex max-w-[80%] flex-row flex-wrap text-start text-xs font-medium text-[#666465] lg:text-lg">
                    {title}
                </p>

                <div className="flex items-center gap-1.5 text-xs font-bold">
                    <Star1 color="#FFC700" size={16} />{' '}
                    <span className="text-black">{rate}</span>{' '}
                    <span className="text-[#847379]">({reviews} Reviews)</span>
                </div>

                <div className="flex items-center gap-5">
                    <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                        <TruckFast size={18} />
                        {shipping}
                    </div>
                    {discount && <BadgeOffer discount={discount} />}
                </div>
            </div>
        </div>
    )
}
export default ProductItemVertical
