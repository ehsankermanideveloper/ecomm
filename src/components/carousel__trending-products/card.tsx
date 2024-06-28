import Link from 'next/link'
import React from 'react'
import OfferPrice from '../offerPrice'
import BadgeOffer from '../ui/Badge.offer'
import VideoPlayer from '../VideoPlayer'

type Props = {
    id: string
    gallery: string[]
    video: string
    currency: string
    price: number
    discount: number
    activeSlide: boolean
}

export default function Card({
    id,
    gallery,
    video,
    currency,
    price,
    discount,
    activeSlide,
}: Props) {
    return (
        <Link
            href={`/product/${id}`}
            className="flex flex-col overflow-hidden rounded-[1.25rem] border-2 border-[#F5F5F7]"
        >
            <VideoPlayer
                src={video}
                poster={gallery[0]}
                activeSlide={activeSlide}
            />

            <div className="flex items-start gap-3 rounded-b-[1.25rem] bg-white p-3">
                <img src={gallery[1]} alt="" className="h-auto w-14" />

                <div>
                    <div className="flex gap-2">
                        <span className="text-base font-bold text-[#52C96C] lg:text-xl">
                            NOW {currency}
                            {price}
                        </span>
                        <OfferPrice
                            price={price}
                            discount={discount}
                            currency={currency}
                            className="me-auto hidden lg:block"
                        />
                        <BadgeOffer discount={discount} />
                    </div>

                    <OfferPrice
                        price={price}
                        discount={discount}
                        currency={currency}
                        className="me-auto lg:hidden"
                    />
                    <p className="text-xs font-medium text-[#A5A5A5] lg:text-sm">
                        Flare Yoga Pants for Women ButteryLeggings ....
                    </p>
                </div>
            </div>
        </Link>
    )
}
