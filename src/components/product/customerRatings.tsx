'use client'
import React, { useState } from 'react'
import ReviewCount from './reviewCount'
import ButtonModal from '../button__modal'
import { useRouter } from '@/navigation'
import ProgressbarProductRating from '../progressbar__product-rating'
import useLargeScreen from '@/hooks/useLargeScreen'
import { useParams } from 'next/navigation'
import { useQuery } from '@tanstack/react-query'
import getReviewsRating from '@/queries/reviews/getReviewsRating'

export default function CustomerRatings({ productInstanceId }: any) {
    const router = useRouter()
    const { slug } = useParams()

    const { status, data } = useQuery({
        queryKey: ['get-reviews-rating'],
        queryFn: async () => await getReviewsRating(slug[1]),
    })

    const largeScreen = useLargeScreen()

    const handleViewAll = () => {
        router.push(`/reviews/${slug[1]}`)
    }

    return (
        <>
            <h3 className="mb-3 text-lg font-bold text-black lg:mb-10 lg:text-[2rem] lg:leading-tight">
                Customer Ratings & Reviews
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex w-full flex-col gap-5 lg:w-auto">
                    <p className="text-[2rem] font-bold leading-tight lg:text-[4rem]">
                        {data?.result.avg?.toFixed(1)} out of 5
                    </p>

                    <ReviewCount
                        rate={data?.result.avg?.toFixed(1)}
                        number={data?.result.total ?? 0}
                        className="text-lg"
                        sizeStar="24"
                    />

                    {!largeScreen && <ProgressbarProductRating />}

                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                        <ButtonModal
                            activeModal={`write-review`}
                            query={`?productInstanceId=${productInstanceId}`}
                            className="ms-auto flex h-10 w-32 items-center justify-center rounded-lg border border-primary bg-primary text-white lg:ms-0"
                        >
                            Write a review
                        </ButtonModal>

                        <button
                            className="flex h-10 w-32 items-center justify-center rounded-lg border border-border-primary text-font-gray"
                            onClick={handleViewAll}
                        >
                            View all reviews
                        </button>
                    </div>
                </div>

                {largeScreen && <ProgressbarProductRating />}
            </div>
        </>
    )
}
