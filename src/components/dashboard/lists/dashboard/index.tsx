'use client'
import ButtonFavorite from '@/components/buttons/favorite'
import CardProduct from '@/components/cards/product'
import { Link } from '@/navigation'
import getReviewsRating from '@/queries/reviews/getReviewsRating'
import getFavorite from '@/queries/wishlists/getFavorite'
import { useQuery } from '@tanstack/react-query'
import { count } from 'console'
import { ShoppingCart } from 'iconsax-react'
import { useEffect, useState } from 'react'

export default function ListsDashboard() {
    const [result, setResult] = useState<any>()
    const { data } = useQuery({
        queryKey: ['get-favorite'],
        queryFn: getFavorite,
    })

    useEffect(() => {
        setResult(data?.result)
    }, [data])

    return (
        <div className="rounded-2xl bg-white p-6">
            <div className="flex items-center justify-between">
                <p className="text-2xl font-semibold text-[#252525] underline underline-offset-8">
                    My Favorite List
                </p>

                <Link
                    href={'/dashboard/lists'}
                    className="font-semibold text-[#4A8CE7] underline underline-offset-2"
                >
                    Show all
                </Link>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-7">
                {result?.map(({ product, productInstance, id }) => {
                    const favoriteId = id
                    const colors = [
                        productInstance?.fieldsValue?.filter(
                            (v: { type: string }) => v.type == 'color'
                        )[0]?.value,
                    ]

                    const reviews = async () =>
                        await getReviewsRating(productInstance?.slug)

                    const image = product?.galleries[0].file.link
                    const price = {
                        min: productInstance?.price,
                        max: productInstance?.price,
                    }
                    const discount = productInstance?.discount
                    const title = productInstance?.title

                    const review = {
                        // @ts-ignore
                        count: reviews?.result?.total,
                        // @ts-ignore
                        avg: reviews?.result?.avg,
                    }

                    return (
                        <div className={`favorite-${favoriteId}`} key={id}>
                            <Link
                                href={`/product/${product?.id}/${productInstance?.slug}`}
                            >
                                <CardProduct
                                    {...{
                                        colors,
                                        image,
                                        price,
                                        title,
                                        discount,
                                        review,
                                    }}
                                />
                            </Link>

                            <div className="mt-6 flex items-center gap-2">
                                <button className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-primary-600 font-medium text-[#3570DB]">
                                    <ShoppingCart
                                        variant="Outline"
                                        size="1.5rem"
                                    />
                                    <span>Add To your cart</span>
                                </button>

                                <ButtonFavorite
                                    style={2}
                                    place="card"
                                    productId={product?.id}
                                    productInstanceSlug={productInstance?.slug}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
