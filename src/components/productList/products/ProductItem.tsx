'use client'
import type { FC } from 'react'

import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { Star1, TruckFast } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { Link } from '@/navigation'
import ShowRate from '@/components/showRate'
import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'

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

        slug,
        title,
        productName,
        productInstanceIds,
        productId,
    } = product

    {
        console.log({ product })
    }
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
                <ButtonFavorite
                    place="card"
                    className=" absolute bottom-3 start-3 bg-white p-1 rounded-full"
                    productId={productId}
                    productInstanceSlug={slug}
                />
                <ColorBullets colors={colorOptions ?? []} />
            </div>

            <div
                className={cn(
                    'flex flex-col justify-around gap-2 p-3',
                    direction == 'horizontal' ? 'w-full' : 'col-span-6'
                )}
            >
                <div className="flex flex-col justify-start gap-2">
                    <h2 className="truncate text-start text-sm font-semibold text-grayscale-950 lg:text-base">
                        {productName}
                    </h2>
                    <p className="w-full truncate text-sm font-semibold text-grayscale-950 md:text-sm">
                        {title}
                    </p>

                    <ShowRate
                        rate={review?.avg ?? 0}
                        total={review?.count ?? 0}
                    />

                    <ShowPrice
                        price={formattedPrice}
                        className={cn(
                            'truncate text-start font-bold text-grayscale-950',
                            formattedPrice?.max?.value ? 'text-xl' : 'text-sm'
                        )}
                    />
                </div>
            </div>
        </Link>
    )
}
export default ProductItem
