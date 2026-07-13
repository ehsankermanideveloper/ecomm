'use client'

import type { FC } from 'react'
import ShowPrice from '@/components/showPrice'
import { cn } from '@/lib/utils'
import { ProductPLP } from '@/queries/productList/getProductList'
import { useTranslations } from 'next-intl'
import Image from '@/components/image'
import { Link } from '@/navigation'
import Star from '@/components/icons/star'
import ButtonFavorite from '@/components/buttons/favorite'
import ColorBullets from '@/components/color__bullets'
import { Button } from '@/components/ui/button'
import { Add } from 'iconsax-react'
import useUserData from '@/queries/user/useUserData'
import { useCartActions } from '@/queries/cart/useCart'
import { useRouter } from 'next/navigation'
import ShowCities from './ShowCities'
import { FormattedPrice } from '@/queries/types'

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
        productCode,
        productName,
        productInstanceIds,
        review,
        colorOptions,
    } = product
    const t = useTranslations()
    const productInstanceId = !!productInstanceIds ? productInstanceIds[0] : ''
    const productTitle = `${productName} ${t('code')}  ${productCode}`
    const { user } = useUserData()
    const { addToCart } = useCartActions()
    const router = useRouter()

    const handleAddToCart = () => {
        if (!user) {
            router.push('/login')
            return
        }
        if (!productInstanceId) return
        addToCart.mutate({
            productInstanceId,
            qty: 1,
        })
    }
    return (
        <article
            className={cn(
                'relative w-full overflow-hidden',
                className,
                direction == 'horizontal'
                    ? 'flex flex-col justify-between'
                    : 'grid grid-cols-12'
            )}
            aria-labelledby={`product-card-title-${product.productId ?? slug}`}
        >
           

            <Button
                type="button"
                variant="outline"
                className="absolute bottom-2 left-2 z-10 h-9 w-9 rounded-lg border-gray-300 bg-base-white p-0 text-grayscale-950 md:hidden"
                onClick={handleAddToCart}
                aria-label="Add to cart"
            >
                <Add size="20" />
            </Button>

            <Link
                href={{
                    pathname: `/product/[slug]`,
                    params: { slug },
                }}
                className={cn(
                    'w-full gap-4',
                    direction == 'horizontal'
                        ? 'flex flex-col justify-between'
                        : 'grid grid-cols-12'
                )}
            >
                <figure
                    className={cn(
                        'relative m-0 rounded-2xl bg-[#F2F2F2]',
                        direction == 'horizontal'
                            ? 'w-full'
                            : 'col-span-6 rounded-e-none'
                    )}
                >
                    <Image
                        src={
                            (gallery?.[0]?.url as string) +
                            '&x-oss-process=image%2Fresize&h_=250&w_=250'
                        }
                        width={310}
                        height={310}
                        h_={300}
                        w_={300}
                        alt={gallery?.[0]?.altText || productName || ''}
                        className="aspect-square w-full overflow-hidden"
                    />

                    <ColorBullets colors={colorOptions ?? []} />
                    <figcaption className="sr-only">{productTitle}</figcaption>
                     <div className="absolute bottom-2 right-2 z-10 md:left-4 md:right-auto md:top-4">
                <ButtonFavorite
                    className="h-9 w-9 rounded-full bg-base-white hover:bg-base-white md:h-12 md:w-12"
                    style={1}
                    place="page"
                    slug={slug}
                />
            </div>
                </figure>

                <div
                    className={cn(
                        'flex flex-col gap-2',
                        direction == 'horizontal' ? 'w-full' : 'col-span-6'
                    )}
                >
                    <h3
                        id={`product-card-title-${product.productId ?? slug}`}
                        className="line-clamp-2 h-[2.6em] text-start text-xs font-semibold leading-tight text-grayscale-950 md:h-[3em] lg:text-base"
                    >
                        {productTitle}
                    </h3>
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
                            'truncate text-base font-bold text-grayscale-950 md:text-2xl'
                        )}
                    />
                </div>
            </Link>
        </article>
    )
}
export default ProductDetailsItem
