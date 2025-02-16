import ColorBullets from '@/components/color__bullets'
import { Link } from '@/navigation'
import type { FC } from 'react'
import { Product } from '..'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { Star1 } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'

interface ProductItemProps {
    product: Product
    locale: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const ProductItemVertical: FC<ProductItemProps> = ({
    product,
    className,
    direction = 'horizontal',
}) => {
    const {
        review,
        colorOptions,
        gallery,
        formattedPrice,
        productId,
        slug,
        title,
    } = product

    const t = useTranslations()

    return (
        <Link
            // @ts-expect-error
            href={`/product/${productId}/${slug}`}
            className={cn('grid grid-cols-12 gap-4 border-[1px] rounded-md border-gray-300 p-5 hover:shadow-2xl', className)}
        >
            <div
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
            </div>

            <div
                className={cn(
                    'col-span-6 flex flex-col gap-6',
                    direction == 'horizontal' ? 'col-span-12' : 'col-span-6'
                )}
            >
                <p className="line-clamp-2 flex max-w-[80%] flex-row flex-wrap text-start text-xs font-medium text-grayscale-950 lg:text-lg">
                    {title}
                </p>

                <div className="flex flex-col sm:flex-row justify-start  sm:justify-between">
                    <div className="flex flex-col items-end justify-center">
                        <div className="flex flex-row items-center gap-1.5 text-xs font-bold">
                            <Star1 color="#FFC700" size="1rem" />{' '}
                            <span className="text-black">{review?.avg}</span>{' '}
                            <span className="text-[#847379]">
                                ({review?.count} {t('reviews')})
                            </span>
                        </div>
                        <div className="h-6 hidden sm:flex"  />
                    </div>
                    <ShowPrice
                        price={formattedPrice}
                        className={cn("font-bold text-grayscale-700",formattedPrice?.max?.value?'text-xl':'text-sm')}
                    />
                </div>
            </div>
        </Link>
    )
}
export default ProductItemVertical
