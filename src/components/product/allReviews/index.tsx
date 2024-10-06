'use client'
import ButtonShowMoreLess from '@/components/buttons/show-more-less'
import CardProductReview from '@/components/cards/product-review'

import getReviews from '@/queries/reviews/getReviews'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useState } from 'react'

const dataTags = [
    { name: 'price', review: 20 },
    { name: 'material', review: 100 },
    { name: 'size', review: 3 },
    { name: 'appearance', review: 53 },
    { name: 'comfort', review: 15 },
    { name: 'fit', review: 15 },
]

export default function AllReviews() {
    const { slug } = useParams()
    const [more, setMore] = useState(4)

    const { status, data } = useQuery({
        queryKey: ['get-reviews'],
        queryFn: async () => await getReviews(slug[1]),
    })

    return (
        <div>
            <p className="mt-5 text-2xl font-bold text-black">Reviews</p>
            {false && (
                <div className="opacity-30">
                    <div className="mt-5 flex items-center gap-2">
                        {dataTags.map((item, index) => (
                            <button
                                type="button"
                                key={`product-review-tag-${index}`}
                                className="rounded-lg border border-border-primary bg-white px-3 py-2 text-sm capitalize"
                            >
                                {item.name} ({item.review})
                            </button>
                        ))}
                    </div>

                    <hr className="mt-10 border-t-2 border-border-primary" />
                </div>
            )}

            <div className="mt-10 columns-2 gap-5 space-y-5">
                {status &&
                    data?.result?.map(
                        (item, index) =>
                            index < more && (
                                <CardProductReview
                                    key={`product-all-review-${index}`}
                                    {...item}
                                />
                            )
                    )}
            </div>

            {data?.result?.length > 4 && (
                <ButtonShowMoreLess
                    setter={setMore}
                    lessCount={4}
                    moreCount={data?.result.length}
                />
            )}
        </div>
    )
}
