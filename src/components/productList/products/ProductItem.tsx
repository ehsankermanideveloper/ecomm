import ColorBullets from '@/components/color__bullets'
import Star from '@/components/icons/star'
import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { Link } from '@/navigation'
import { ProductPLP } from '@/queries/productList/getProductList'
import { FormattedPrice } from '@/queries/types'
import { useTranslations } from 'next-intl'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import type { FC } from 'react'
import ShowCities from './ShowCities'

const ButtonFavorite = dynamic(() => import('@/components/buttons/favorite'), {
    ssr: false,
})

interface ProductItemProps {
    product: ProductPLP
    locale?: string
    className?: string
    direction?: 'horizontal' | 'vertical'
    role?: string
}

const ProductItem: FC<ProductItemProps> = ({
    product,
    className,
    direction = 'horizontal',
    role,
}) => {
    const t = useTranslations()
    const {
        review,
        colorOptions,
        gallery,
        formattedPrice,
        slug,
        title,
        productName,
        productCode,
    } = product

    return (
        <article
            role={role}
            className={cn(
                'w-full overflow-hidden rounded-2xl',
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
                    'relative rounded-md bg-white',
                    direction == 'horizontal'
                        ? 'w-full rounded-b-none'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <figure className="m-0">
                    <Image
                        loading="lazy"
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
                        className="aspect-square w-full overflow-hidden rounded-2xl bg-grayscale-100"
                    />
                    <figcaption className="sr-only">
                        {productName}
                    </figcaption>
                </figure>
                <ButtonFavorite
                    place="card"
                    className={cn(
                        'absolute end-3 top-3 rounded-full bg-white shadow-[0_4px_24px_0_rgba(0,0,0,0.10)]'
                    )}
                    slug={slug}
                />
                <ColorBullets colors={colorOptions ?? []} />
            </Link>
            <Link
                href={{
                    pathname: `/product/[slug]`,
                    params: { slug },
                }}
                className={cn(
                    'relative rounded-md bg-white',
                    direction == 'horizontal'
                        ? 'w-full rounded-b-none'
                        : 'col-span-6 rounded-e-none'
                )}
            >
                <div
                    className={cn(
                        'flex flex-col justify-around gap-2 p-3',
                        direction == 'horizontal' ? 'w-full' : 'col-span-6'
                    )}
                >
                    <div className="flex flex-col justify-start gap-2">
                        <h2 className="truncate text-start text-sm font-semibold text-grayscale-950 lg:text-base">
                            {`${productName} ${t('code')}  ${productCode}`}
                        </h2>
                        <p className="w-full truncate text-sm font-semibold text-grayscale-950 md:text-sm">
                            {title}
                        </p>

                        <ShowCities
                            cities={product.cities ?? []}
                            activeStoreCount={product?.activeStoreCount}
                            storeName={product?.storeName}
                        />

                        <div className="flex flex-row items-center gap-2">
                            <div className="flex items-center gap-1.5 text-xs font-normal text-grayscale-950 md:text-sm">
                                <Star
                                    color="#F36C21"
                                    stroke="#F2581C"
                                    size="1rem"
                                    type="outline-2"
                                />
                                {review?.avg}
                            </div>
                            {Number(review?.count) > 0 && (
                                <span className="text-xs font-normal text-grayscale-700 md:text-sm">
                                    ({review?.count} {t('review')})
                                </span>
                            )}
                        </div>

                        <ShowPrice
                            price={formattedPrice as FormattedPrice}
                            className={cn(
                                'truncate text-start font-bold text-grayscale-950',
                                formattedPrice?.max?.value
                                    ? 'text-xl'
                                    : 'text-sm'
                            )}
                        />
                    </div>
                </div>
            </Link>
        </article>
    )
}
export default ProductItem
