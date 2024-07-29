'use client'
import React, { useState } from 'react'
import CardProductReview from '../card__product-review'
import ButtonShowMoreLess from '../button__show-more-less'
import useLargeScreen from '@/hooks/useLargeScreen'

const dataTags = [
    { name: 'price', review: 20 },
    { name: 'material', review: 100 },
    { name: 'size', review: 3 },
    { name: 'appearnce', review: 53 },
    { name: 'comfort', review: 15 },
    { name: 'fit', review: 15 },
]

const dataAllReviews = [
    {
        name: 'Darcy',
        title: 'Great material, Come the next Day, Good Price',
        description:
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        image: '/images/product/product-5.png',
        rate: 4,
        reply: {
            name: 'jessica simpson',
            url: '#',
            description:
                'Hello. This is Lea from Straight Talk Wireless. Thank you for the feedback and the perfect rating. Have a great day!',
        },
    },
    {
        name: 'Lisa',
        description:
            'Not usually an E-comme clothes shopper, but with all the prices going up I need affordable options. These run tts, long and have great stretch for comfort. The fabric is thick so no lines and dimples show. So glad I got these. I saw them from The Chic on the Cheap girl on YT',
        rate: 1,
    },
    {
        name: 'Shannon',
        title: 'So comfortable, runs large',
        description: `I typically wesr a 16 in most other brands so that's what I ordered in the white pair. They are lightweight and quite comfortable but they definitely ran large. I exchanged them for a 14 which fit much better but I feel like I could probably even do a 12 since the pants start to stretch/loosen up after an hour or so of wearing them. Perfect lightweight option for hot summer days.`,
        rate: 5,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
    {
        name: 'Shannon',
        title: 'Amazing Clothes!',
        description: `I bought these in the light denim wash and the dark denim wash and they are very different jeans. The light denim is *perfect* and exactly what I was looking for. Baggy/flared right at the ideal spot on the leg, where it's still fitted in the butt/thigh area so it doesn't look frumpy. The dark wash is a lot baggier starting higher up on the leg, so it's not as flattering, but both fit great in my waist and are so comfortable. Can't believe how cheap these are for the quality! I used to buy everlane, Abercrombie, and even more expensive brands like AG and these jeans still have become my absolute favorite!`,
        rate: 4,
    },
]

export default function AllReviews() {
    const [more, setMore] = useState(4)

    return (
        <div>
            <p className="text-2xl font-bold text-black">FrequentMentions</p>

            <div className="mt-5 flex items-center gap-2">
                {dataTags.map((item, index) => (
                    <button
                        type="button"
                        key={`product-review-tag-${index}`}
                        className="border-border-primary rounded-lg border bg-white px-3 py-2 text-sm capitalize"
                    >
                        {item.name} ({item.review})
                    </button>
                ))}
            </div>

            <hr className="border-border-primary mt-10 border-t-2" />

            <div className="mt-10 columns-2 gap-5 space-y-5">
                {dataAllReviews.map(
                    (item, index) =>
                        index < more && (
                            <CardProductReview
                                key={`product-all-review-${index}`}
                                {...item}
                            />
                        )
                )}
            </div>

            {dataAllReviews.length > 4 && (
                <ButtonShowMoreLess
                    setter={setMore}
                    lessCount={4}
                    moreCount={dataAllReviews.length}
                />
            )}
        </div>
    )
}
