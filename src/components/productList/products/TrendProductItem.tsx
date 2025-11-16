'use client'
import type { FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import Image from 'next/image'
import { Link } from '@/navigation'
import ColorBullets from '@/components/color__bullets'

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
    const { gallery, formattedPrice, slug, colorOptions, productName } = product

    return (
        <Link
            href={{
                pathname: `/product/[slug]`,
                params: { slug },
            }}
            className={cn(
                'h-[564px] w-full overflow-hidden rounded-2xl border border-grayscale-200 bg-base-white',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between'
                    : 'grid grid-cols-12'
            )}
        >
            <div
                className={cn(
                    'relative rounded-2xl',
                    direction == 'horizontal'
                        ? 'w-full'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <Image
                    src={
                        gallery?.[0]?.url
                            ? `${gallery?.[0]?.url}`
                            : '/images/placeholder.webp'
                    }
                    width={310}
                    height={440}
                    alt={productName || ''}
                    className="h-[440px] w-full"
                />

                <ColorBullets colors={colorOptions ?? []} />
            </div>

            <div
                className={cn(
                    'flex flex-col gap-1 px-4 py-6',
                    direction == 'horizontal' ? 'w-full' : 'col-span-6'
                )}
            >
                <ShowPrice
                    price={formattedPrice}
                    className={cn(
                        'truncate text-xl font-bold text-grayscale-950'
                    )}
                />
                <span className="line-clamp-2 text-start text-sm font-normal text-grayscale-700">
                    {productName}
                </span>
            </div>
        </Link>
    )
}
export default TrendProductItem
