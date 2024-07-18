'use client'
import React from 'react'
import ReviewCount from './reviewCount'
import ButtonModal from '../button__modal'
import { useRouter } from 'next/navigation'
import ProgressbarProductRating from '../progressbar__product-rating'
import useLargeScreen from '@/hooks/useLargeScreen'

export default function CustomerRatings() {
    const router = useRouter()

    const largeScreen = useLargeScreen()

    const handleViewAll = () => {
        router.push('/reviews/1232424 ')
    }

    return (
        <>
            <h3 className="mb-3 text-lg font-bold text-black lg:mb-10 lg:text-[2rem] lg:leading-tight">
                Customer Ratings & Reviews
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex w-full flex-col gap-5 lg:w-auto">
                    <p className="text-[2rem] font-bold leading-tight lg:text-[4rem]">
                        4.9 out of 5
                    </p>

                    <ReviewCount
                        rate={4.9}
                        number={109}
                        className="text-lg"
                        sizeStar="24"
                    />

                    {!largeScreen && <ProgressbarProductRating />}

                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                        <ButtonModal
                            activeModal="write-review"
                            className="ms-auto flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white lg:ms-0"
                        >
                            Write a review
                        </ButtonModal>

                        <button
                            className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#CDCFD2] text-[#3E5D66]"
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
