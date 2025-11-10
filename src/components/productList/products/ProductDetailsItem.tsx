'use client'
import type { FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/navigation'
import Star from '@/components/icons/star'
import ButtonFavorite from '@/components/buttons/favorite'

interface ProductItemProps {
    product: ProductPLP
    locale?: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const ProductDetailsItem: FC<ProductItemProps> = ({
    product,
    className,
    direction = 'horizontal',
}) => {
    const {
        gallery,
        formattedPrice,
        slug,
        productId,
        productName,
        productInstanceIds,
        review,
    } = product
    const productInstanceId = !!productInstanceIds ? productInstanceIds[0] : ''

    const t = useTranslations()
    return (
        <Link
            href={{
                pathname: `/product/[slug]`,
                params: { slug },
            }}
            className={cn(
                'w-full gap-4 overflow-hidden',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between'
                    : 'grid grid-cols-12'
            )}
        >
            <div
                className={cn(
                    'relative rounded-2xl bg-[#F2F2F2] p-2',
                    direction == 'horizontal'
                        ? 'w-full'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <div
                    className="absolute left-4 top-4 z-10"
                    onClick={(e) => {
                        e.preventDefault()
                    }}
                >
                    <ButtonFavorite
                        style={1}
                        place="card"
                        productId={productId}
                        productInstanceSlug={slug}
                        productInstanceId={productInstanceId}
                    />
                </div>

                <Image
                    src={
                        gallery?.[0]?.url
                            ? `${gallery?.[0]?.url}&x-oss-process=image%2Fresize&h_=250&w_=250`
                            : '/images/placeholder.webp'
                    }
                    width={310}
                    height={310}
                    alt={productName || ''}
                    className="aspect-square w-full overflow-hidden"
                />

                {/* <ColorBullets colors={colorOptions} /> */}
            </div>

            <div
                className={cn(
                    'flex flex-col gap-2',
                    direction == 'horizontal' ? 'w-full' : 'col-span-6'
                )}
            >
                <span className="line-clamp-2 h-[3em] text-start text-xs font-semibold leading-tight text-grayscale-950 lg:text-base">
                    {productName}
                </span>

                {review?.count && review?.count > 0 ? (
                    <div className="flex flex-row items-center gap-2">
                        <div className="flex items-center gap-1.5 text-sm font-normal text-grayscale-950">
                            <Star
                                color="#E5C60D"
                                stroke="#C69B08"
                                size="1rem"
                                type="outline-2"
                            />
                            {review?.avg}
                        </div>

                        <span className="text-sm font-normal text-grayscale-700">
                            ({review?.count} {t('reviews')})
                        </span>
                    </div>
                ) : (
                    <div />
                )}

                <ShowPrice
                    price={formattedPrice}
                    className={cn(
                        'truncate text-2xl font-bold text-grayscale-950'
                    )}
                />
            </div>
        </Link>
    )
}
export default ProductDetailsItem
