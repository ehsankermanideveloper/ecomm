import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import PriceOffer from '@/components/prices/offer'
import ReviewCount from '@/components/product/reviewCount'
import BadgeOffer from '@/components/ui/Badge.offer'
import { TruckFast } from 'iconsax-react'
import React from 'react'
import { type CardProduct } from './type'

export default function CardProduct({
    image,
    colors,
    title,
    currency,
    price,
    discount,
    reviewCount,
    reviewAvg,
}: CardProduct) {
    return (
        <div className="flex w-full flex-col gap-3">
            <div className="relative overflow-hidden rounded-2xl">
                <Image
                    src={image}
                    alt=""
                    width={360}
                    height={360}
                    className="aspect-square w-full"
                />
                <ColorBullets {...{ colors }} />
            </div>

            <div className="flex items-start gap-1.5 text-2xl font-bold text-[#40C792]">
                NOW {currency}
                {price}
                <PriceOffer
                    price={price}
                    currency={currency}
                    discount={discount}
                />
            </div>

            <p className="text-xs font-medium text-[#666465] lg:text-lg">
                {title}
            </p>

            <ReviewCount number={reviewCount} rate={reviewAvg} />

            <div className="flex items-center gap-5">
                <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                    <TruckFast size={18} />
                    Free Shipping
                </div>

                {discount && <BadgeOffer discount={discount} />}
            </div>
        </div>
    )
}
