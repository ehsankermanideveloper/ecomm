'use client'

import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import { Messages2 } from 'iconsax-react'
import React, { useState } from 'react'
import Rating from '@/components/rating'

export default function ReviewWaitingCard() {
    const [rating, setRating] = useState<number>(0)

    return (
        <div className="flex gap-5 rounded-3xl border border-grayscale-100 p-4">
            <div>
                <Image
                    src={'/images/landing/cate-2.png'}
                    priority={false}
                    alt=""
                    className="aspect-auto w-40"
                    width={160}
                    height={220}
                />
            </div>
            <div className="flex flex-1 flex-col gap-3">
                <div className="w-full">
                    <p className="text-xl text-grayscale-950">MackBook Pro</p>

                    <div className="flex justify-between text-xs text-grayscale-500">
                        <p className="flex items-center gap-2">
                            Store:
                            <span className="capitalize text-warning-500 underline underline-offset-2">
                                Mosiso
                            </span>
                        </p>
                        <p className="flex items-center gap-2">
                            Date:
                            <span className="capitalize text-grayscale-950">
                                10 may 2024
                            </span>
                        </p>
                    </div>
                </div>

                <hr />

                <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                        Rate it!
                        <Rating
                            setCount={setRating}
                            count={rating ?? 0}
                            range={5}
                            size="1.5rem"
                        />
                    </div>
                    <Modal2
                        modalName=""
                        trigger={
                            <button className="flex items-center justify-center gap-2 rounded-xl border border-primary-600 py-2 text-primary-600 md:w-80 lg:w-full">
                                <Messages2 /> Write Review
                            </button>
                        }
                        component={(props) => (
                            <ModalWriteReview
                                onClose={props.handleClose}
                                productInstanceId=""
                            />
                        )}
                        className="max-w-2xl p-0 lg:h-[90vh]"
                    />
                </div>
            </div>
        </div>
    )
}
