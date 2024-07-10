'use client'
import React from 'react'
import ProgressBar from '../progress__bar'
import ReviewCount from './reviewCount'
import ButtonModal from '../button__modal'
import { useRouter } from 'next/navigation'

export default function CustomerRatings() {
    const router = useRouter()
    const handleViewAll = () => {
        router.push('/reviews/1232424 ')
    }

    return (
        <>
            <h3 className="mb-10 text-[2rem] font-bold leading-tight text-black">
                Customer Ratings & Reviews
            </h3>
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-5">
                    <p className="text-[4rem] font-bold leading-tight">
                        4.9 out of 5
                    </p>

                    <ReviewCount
                        rate={4.9}
                        number={109}
                        className="text-lg"
                        sizeStar="24"
                    />

                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                        <ButtonModal
                            activeModal="write-review"
                            className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white"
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

                <div className="flex flex-col gap-2">
                    <ProgressBar title="5 star" percent={50} />
                    <ProgressBar title="4 star" percent={30} />
                    <ProgressBar title="3 star" percent={90} />
                    <ProgressBar title="2 star" percent={20} />
                    <ProgressBar title="1 star" percent={70} />
                </div>
            </div>
        </>
    )
}
