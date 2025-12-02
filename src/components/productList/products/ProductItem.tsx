'use client'
import type { FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Star1, TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/navigation'

interface ProductItemProps {
    product: ProductPLP
    locale?: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const ProductItem: FC<ProductItemProps> = ({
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
        productName,
        productModel,
    } = product

    const t = useTranslations()
    return (
        <Link
            href={{
                pathname: `/product/[slug]`,
                params: { slug },
            }}
            className={cn(
                'w-full overflow-hidden rounded-md border border-grayscale-300 hover:shadow-sm',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between gap-2'
                    : 'grid grid-cols-12 gap-4'
            )}
        >
            <div
                className={cn(
                    'relative rounded-md bg-white p-2 md:p-5',
                    direction == 'horizontal'
                        ? 'w-full rounded-b-none'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <Image
                    src={
                        gallery?.[0]?.url
                            ? `${gallery?.[0]?.url}&x-oss-process=image%2Fresize&h_=250&w_=250`
                            : '/images/placeholder.webp'
                    }
                    width={230}
                    height={230}
                    alt={
                        gallery?.[0]?.altText || productName || 'Product Image'
                    }
                    className="aspect-square w-full overflow-hidden"
                />

                {/* <ColorBullets colors={colorOptions} /> */}
            </div>

            <div
                className={cn(
                    'flex flex-col justify-around gap-2 p-3',
                    direction == 'horizontal' ? 'w-full' : 'col-span-6'
                )}
            >
                <section className="flex flex-col gap-2">
                    <h2 className="truncate text-start text-xs font-medium text-grayscale-950 md:h-12 lg:text-base">
                        {productName}
                    </h2>
                    <p className="w-full truncate text-xs font-normal text-grayscale-500 md:text-sm">
                        {title}
                    </p>
                </section>
                <div className="flex flex-col justify-start gap-2 sm:flex-row sm:justify-between">
                    <div className="flex flex-col justify-center md:items-end">
                        <div className="flex flex-row items-center gap-1.5 text-xs font-bold">
                            {review?.count && review?.count == 0 ? (
                                <>
                                    <Star1 color="#FFC700" size="1rem" />{' '}
                                    <span className="text-black">
                                        {review?.avg}
                                    </span>{' '}
                                    <span className="text-[#847379]">
                                        ({review?.count} {t('reviews')})
                                    </span>
                                </>
                            ) : (
                                <div />
                            )}
                        </div>
                        <div className="flex">
                            <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                                <TruckFast size="1.125rem" />
                                {t('Free-Shipping')}
                            </div>
                        </div>
                    </div>
                    <ShowPrice
                        price={formattedPrice}
                        className={cn(
                            'truncate font-bold text-grayscale-700',
                            formattedPrice?.max?.value ? 'text-xl' : 'text-sm'
                        )}
                    />
                </div>
            </div>
        </Link>
    )
}
export default ProductItem
