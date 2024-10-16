import { Link } from '@/navigation'
import { FavoritesResultType } from '@/queries/wishlists/getFavorite'
import React from 'react'
import CardProduct from '@/components/cards/product'
import ButtonAddToCart from '@/components/buttons/addToCart'
import ButtonFavorite from '@/components/buttons/favorite'
import getReviewsRating from '@/queries/reviews/getReviewsRating'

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

    const image = product?.galleries[0].file.link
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
    return (
        <div>
            <Link href={`/product/${product?.id}/${productInstance?.slug}`}>
                <CardProduct
                    {...{
                        colors,
                        image,
                        price,
                        title,
                        review,
                    }}
                />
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
