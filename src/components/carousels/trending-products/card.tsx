import { Link } from '@/navigation'
import React from 'react'
import VideoPlayer from './videoPlayer'
import PriceOffer from '@/components/prices/offer'
import BadgeOffer from '@/components/ui/Badge.offer'
import Image from '@/components/image'

type Props = {
    id: string
    title: string
    gallery: string[]
    video: string
    currency: string
    price: number
    discount: number
    activeSlide: boolean
    locale?: string | string[]
}

export default function Card({
    id,
    title,
    gallery,
    video,
    currency,
    price,
    discount,
    activeSlide,
    locale,
}: Props) {
    return (
        <Link
            href={`/${locale}/product/${id}/${title}`}
            className="flex flex-col overflow-hidden rounded-[1.25rem] border-2 border-[#F5F5F7]"
        >
            <VideoPlayer
                src={video}
                poster={gallery[0]}
                activeSlide={activeSlide}
            />

            <div className="flex items-start gap-3 rounded-b-[1.25rem] bg-white p-3">
                <Image
                    width={320}
                    height={604}
                    src={gallery[1]}
                    alt=""
                    className="h-auto w-14"
                />

                <div>
                    <div className="flex gap-2">
                        <span className="text-base font-bold text-[#52C96C] lg:text-xl">
                            NOW {currency}
                            {price}
                        </span>
                        <PriceOffer
                            price={price}
                            discount={discount}
                            currency={currency}
                            className="me-auto hidden lg:block"
                        />
                        <BadgeOffer discount={discount} />
                    </div>

                    <PriceOffer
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
