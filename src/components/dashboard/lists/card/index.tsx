import { Link } from '@/navigation'
import { FavoritesResultType } from '@/queries/wishlists/getFavorite'
import React from 'react'
import CardProduct from '@/components/cards/product'
import ButtonAddToCart from '@/components/buttons/addToCart'
import ButtonFavorite from '@/components/buttons/favorite'
import getReviewsRating from '@/queries/reviews/getReviewsRating'
import Image from '@/components/image'
import ColorBullets from '@/components/color__bullets'
import PriceOffer from '@/components/prices/offer'
import TruncateText from '@/components/truncateText'
import ReviewCount from '@/components/product/reviewCount'
import { TruckFast } from 'iconsax-react'
import BadgeOffer from '@/components/ui/Badge.offer'
import ShowPrice from '@/components/showPrice'

export default function MyListCard({
    id,
    product,
    productInstance,
}: FavoritesResultType) {
    const colors = [
        productInstance?.fieldsValue?.filter(
            (v: { type: string }) => v.type == 'color'
        )[0]?.value,
    ]

    const reviews = async () => await getReviewsRating(productInstance?.slug)

    const image = product?.galleries?.[0]?.file?.link
    const price = {
        min: productInstance?.price,
        max: productInstance?.price,
    }
    const title = productInstance?.title

    const review = {
        // @ts-ignore
        count: reviews?.result?.total,
        // @ts-ignore
        avg: reviews?.result?.avg,
    }

    const priceOnly = price?.min === price?.max
    const discount = undefined
    const currency = undefined
    return (
        <div>
            <Link
                // @ts-expect-error
                href={`/product/${product?.id}/${productInstance?.slug}`}
            >
                <div className="flex w-full flex-1 gap-3 lg:flex-col">
                    <div className="relative w-64 overflow-hidden rounded-2xl lg:w-full">
                        {image && (
                            <Image
                                src={image}
                                alt=""
                                priority={false}
                                width={360}
                                height={360}
                                className="aspect-square w-full"
                            />
                        )}
                        <ColorBullets {...{ colors }} />
                    </div>
                    <div>
                        <div className="flex items-start gap-1.5 text-2xl font-bold text-[#40C792]">
                            {priceOnly ? (
                                <div className="flex items-start gap-2">
                                    <p
                                        className={`truncate text-lg font-bold ${discount ? 'text-[#52C96C]' : 'text-black'} lg:text-2xl`}
                                    >
                                        {discount && 'NOW'}
                                        <ShowPrice
                                            price={
                                                productInstance?.formattedPrice
                                            }
                                        />
                                    </p>
                                    {discount && (
                                        <PriceOffer
                                            formattedPrice={
                                                productInstance?.formattedPrice
                                            }
                                            discount={discount}
                                        />
                                    )}
                                </div>
                            ) : (
                                <div className="text-lg font-bold text-black lg:text-2xl">
                                    From {currency}
                                    {price?.min} - {currency}
                                    {price?.max}
                                </div>
                            )}
                        </div>

                        <p className="font-medium text-[#666465] lg:text-lg">
                            <TruncateText text={title} maxLength={50} />
                        </p>

                        <div className="mt-auto">
                            <ReviewCount
                                number={review?.count}
                                rate={review?.avg}
                                instanceSlug={productInstance?.slug ?? ''}
                            />

                            <div className="mt-2 flex items-center gap-5">
                                {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                                    <TruckFast size="1.125rem" />
                                    Free Shipping
                                </div> */}

                                {discount && <BadgeOffer discount={discount} />}
                            </div>
                        </div>
                    </div>
                </div>
            </Link>

            <div className="mt-2 flex items-center gap-2">
                <ButtonAddToCart
                    productInstanceId={productInstance?.id}
                    className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary-600 bg-transparent font-medium text-[#3570DB] !shadow-none"
                />

                <ButtonFavorite
                    style={2}
                    place="card"
                    productInstanceSlug={productInstance?.slug}
                    productInstanceId={productInstance?.id}
                />
            </div>
        </div>
    )
}
