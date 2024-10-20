import ColorBullets from '@/components/color__bullets'
import Image from '@/components/image'
import PriceOffer from '@/components/prices/offer'
import ReviewCount from '@/components/product/reviewCount'
import BadgeOffer from '@/components/ui/Badge.offer'
import { TruckFast } from 'iconsax-react'
import React from 'react'
import { type CardProduct } from './type'
import TruncateText from '@/components/truncateText'

export default function CardProduct({
    image,
    colors,
    title,
    currency,
    price,
    discount,
    review,
}: CardProduct) {
    const priceOnly = price?.min === price?.max

    return (
        <div className="flex w-full flex-1 gap-3 lg:flex-col">
            <div className="relative w-64 overflow-hidden rounded-2xl lg:w-full">
                {image && (
                    <Image
                        src={image}
                        alt=""
                        width={360}
                        height={360}
                        className="aspect-square w-full"
                    />
                )}
                <ColorBullets {...{ colors }} />
            </div>
            <div>
                <div className="flex items-start gap-1.5 text-2xl font-bold text-[#40C792]">
                    {priceOnly ? (
                        <div className="flex items-start gap-2">
                            <p
                                className={`truncate text-lg font-bold ${discount ? 'text-[#52C96C]' : 'text-black'} lg:text-2xl`}
                            >
                                {discount && 'NOW'} {currency ?? '$'}
                                {price?.min}
                            </p>
                            {discount && (
                                <PriceOffer
                                    price={price?.min}
                                    currency={currency}
                                    discount={discount}
                                />
                            )}
                        </div>
                    ) : (
                        <div className="text-lg font-bold text-black lg:text-2xl">
                            From {currency}
                            {price?.min} - {currency}
                            {price?.max}
                        </div>
                    )}
                </div>

                <p className="font-medium text-[#666465] lg:text-lg">
                    <TruncateText text={title} maxLength={50} />
                </p>

                <div className="mt-auto">
                    <ReviewCount number={review?.count} rate={review?.avg} />

                    <div className="mt-2 flex items-center gap-5">
                        {/* <div className="flex items-center gap-1 truncate rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                            <TruckFast size="1.125rem" />
                            Free Shipping
                        </div> */}

                        {discount && <BadgeOffer discount={discount} />}
                    </div>
                </div>
            </div>
        </div>
    )
}
