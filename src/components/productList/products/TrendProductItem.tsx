'use client'
import { type FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import Image from 'next/image'
import { Link } from '@/navigation'
import ColorBullets from '@/components/color__bullets'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'

interface ProductItemProps {
    product: ProductPLP
    locale?: string
    className?: string
    direction?: 'horizontal' | 'vertical'
}

const TrendProductItem: FC<ProductItemProps> = ({
    product,
    className,
    direction = 'horizontal',
}) => {
    const t = useTranslations()
    const {
        gallery,
        formattedPrice,
        slug,
        colorOptions,
        productName,
        productCode,
    } = product
    const productTitle = `${productName} ${t('code')}  ${productCode}`

    return (
        <article
            className={cn(
                'w-full overflow-hidden rounded-2xl border border-grayscale-200 bg-base-white',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between'
                    : 'grid grid-cols-12'
            )}
            aria-labelledby={`trend-product-card-title-${product.productId ?? slug}`}
        >
            <Link
                href={{
                    pathname: `/product/[slug]`,
                    params: { slug },
                }}
                className={cn(
                    'w-full',
                    direction == 'horizontal'
                        ? 'flex flex-col justify-between'
                        : 'grid grid-cols-12'
                )}
            >
                <figure
                    className={cn(
                        'relative m-0 rounded-2xl',
                        direction == 'horizontal'
                            ? 'w-full'
                            : 'col-span-6 rounded-e-none'
                    )}
                >
                    <Image
                        loading="lazy"
                        src={
                            gallery?.[0]?.url
                                ? `${gallery?.[0]?.url}&x-oss-process=image%2Fresize&h_=300&w_=300`
                                : '/images/placeholder.webp'
                        }
                        width={310}
                        height={310}
                        alt={gallery?.[0]?.altText || productName || ''}
                        className="w-full"
                    />

                    <ColorBullets colors={colorOptions ?? []} />
                    <figcaption className="sr-only">{productTitle}</figcaption>
                </figure>

                <div
                    className={cn(
                        'flex flex-col gap-1 px-4 py-6',
                        direction == 'horizontal' ? 'w-full' : 'col-span-6'
                    )}
                >
                    <ShowPrice
                        price={formattedPrice as FormattedPrice}
                        className={cn(
                            'truncate text-base font-bold text-grayscale-950 md:text-xl'
                        )}
                    />
                    <h3
                        id={`trend-product-card-title-${product.productId ?? slug}`}
                        className="line-clamp-2 h-[2.6em] text-start text-xs font-normal text-grayscale-700 md:text-sm"
                    >
                        {productTitle}
                    </h3>
                </div>
            </Link>
        </article>
    )
}
export default TrendProductItem
