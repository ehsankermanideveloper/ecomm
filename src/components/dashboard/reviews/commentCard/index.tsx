'use client'

import Image from '@/components/image'
import Modal2 from '@/components/modals/modal2'
import ModalWriteReview from '@/components/modals/writeReview'
import { Clock, Messages2 } from 'iconsax-react'
import React, { useState } from 'react'
import Rating from '@/components/rating'
import ReviewOptionButton from '../optionButton'

export default function ReviewCommentCard() {
    const [rating, setRating] = useState<number | undefined>()

    return (
        <div className="relative flex flex-col gap-5 p-4">
            <ReviewOptionButton id="" className="absolute end-0" />

            <div className="flex gap-5">
                <div>
                    <Image
                        src={'/images/landing/cate-2.png'}
                        alt=""
                        className="aspect-auto w-40"
                        width={160}
                        height={220}
                    />
                </div>
                <div className="flex flex-1 flex-col gap-5">
                    <p className="text-xl text-grayscale-950">MackBook Pro</p>

                    <div className="flex h-7 w-32 items-center justify-center gap-1 rounded-full bg-grayscale-100 text-xs font-bold text-grayscale-400">
                        <Clock size={16} /> in checking
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3">
                <p className="text-2xl font-medium text-base-black">
                    Best Quality
                </p>

                <p className="text-xl font-medium text-grayscale-600">
                    This is a best mobile in world
                </p>

                <ul className="list-inside list-['+'] marker:text-success-600">
                    <li>
                        <span className="ps-2">best quality</span>
                    </li>
                </ul>

                <ul className="list-inside list-['-'] marker:text-error-600">
                    <li>
                        <span className="ps-2">note work</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
