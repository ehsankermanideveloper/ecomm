import type { FC } from 'react'
import dynamic from 'next/dynamic'

const ButtonFavorite = dynamic(() => import('@/components/buttons/favorite'), {
    ssr: false,
})
import ColorBullets from '@/components/color__bullets'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import ShowCities from './ShowCities'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import Image from 'next/image'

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
    } = product

    return (
        <article
            className={cn(
                'product-item w-full overflow-hidden rounded-md border border-grayscale-300 hover:shadow-sm',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between gap-2'
                    : 'grid grid-cols-12 gap-4'
            )}
        >
            <Link
                href={{
                    pathname: `/product/[slug]`,
                    params: { slug },
                }}
                className={cn(
                    'relative rounded-md bg-white p-2 md:p-5',
                    direction == 'horizontal'
                        ? 'w-full rounded-b-none'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <figure>
                    <Image
                        src={
                            gallery?.[0]?.url
                                ? `${gallery?.[0]?.url}&x-oss-process=image%2Fresize&h_=250&w_=250`
                                : '/images/placeholder.webp'
                        }
                        width={230}
                        height={230}
                        alt={
                            gallery?.[0]?.altText ||
                            productName ||
                            'Product Image'
                        }
                        className="aspect-square w-full overflow-hidden"
                    />
                    <figcaption className="sr-only">{productName}</figcaption>
                </figure>
                <ButtonFavorite
                    place="card"
                    className="absolute bottom-3 start-3 rounded-full bg-white p-1"
                    slug={slug}
                />
                <ColorBullets colors={colorOptions ?? []} />
            </Link>

            <div
                className={cn(
                    'flex flex-col justify-around gap-2 p-3',
                    direction == 'horizontal' ? 'w-full' : 'col-span-6'
                )}
            >
                <div className="flex flex-col justify-start gap-2">
                    <Link
                        href={{
                            pathname: `/product/[slug]`,
                            params: { slug },
                        }}
                    >
                        <h2 className="truncate text-start text-sm font-semibold text-grayscale-950 lg:text-base">
                            {productName}
                        </h2>
                    </Link>
                    <p className="w-full truncate text-sm font-semibold text-grayscale-950 md:text-sm">
                        {title}
                    </p>

                    <ShowCities cities={product.cities ?? []} />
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
        </article>
    )
}
export default ProductItem
