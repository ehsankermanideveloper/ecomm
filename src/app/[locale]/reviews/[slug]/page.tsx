'use client'
import Breadcrumb from '@/components/breadcrumb'
import ButtonModal from '@/components/button__modal'
import CardProductReview from '@/components/card__product-review'
import CarouselProductCustomerImages from '@/components/carousel__product-customer-images'
import CompareReviews from '@/components/compare__reviews'
import Modal from '@/components/modal'
import ModalCustomerImages from '@/components/modal__customer-images'
import ModalProductGallery from '@/components/modal__product-gallery'
import CustomerRatings from '@/components/product/customerRatings'
import ReviewCount from '@/components/product/reviewCount'
import ProgressBar from '@/components/progress__bar'
import ContainerPrimary from '@/components/container__primary'
import React from 'react'

const data = Array.from({ length: 9 })

const breadcrumbData = [
    { title: 'Sub page', url: '/category/saving-3/kkkk' },
    { title: 'Sub page', url: '/product/saving-3/kkkk' },
]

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

export default function ProductReviews() {
    return (
        <>
            <ContainerPrimary>
                <div className="my-5">
                    <Breadcrumb data={breadcrumbData} />
                </div>
                <div className="flex gap-20">
                    {/* Product statistics */}
                    <div>
                        <h3 className="mb-5 text-2xl font-bold text-black">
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

                                <div className="flex flex-col gap-2">
                                    <ProgressBar title="5 star" percent={50} />
                                    <ProgressBar title="4 star" percent={30} />
                                    <ProgressBar title="3 star" percent={90} />
                                    <ProgressBar title="2 star" percent={20} />
                                    <ProgressBar title="1 star" percent={70} />
                                </div>

                                <div className="mt-5 flex gap-5 text-sm font-semibold">
                                    <ButtonModal
                                        activeModal="write-review"
                                        className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white"
                                    >
                                        Write a review
                                    </ButtonModal>
                                </div>
                            </div>
                        </div>
                    </div>

                    <CompareReviews />
                </div>

                <hr className="my-10" />
            </ContainerPrimary>

            <ContainerPrimary>
                <div className="mb-4 flex items-center justify-between text-2xl">
                    <p className="font-bold">Customer images</p>

                    <ButtonModal
                        activeModal="customer-images"
                        className="font-medium underline underline-offset-2"
                    >
                        View all
                    </ButtonModal>

                    <Modal
                        modalName="customer-images"
                        component={<ModalCustomerImages />}
                        className="max-w-2xl"
                    />
                </div>
                <div className="relative grid grid-cols-8 gap-4">
                    {data.map(
                        (item, index) =>
                            index < 8 && (
                                <div
                                    key={`product-customer-image-${index}`}
                                    className="relative aspect-square w-36 overflow-hidden rounded-2xl border"
                                >
                                    <img
                                        src={'/images/product/phone-1.png'}
                                        alt=""
                                        className="h-full w-full"
                                    />
                                </div>
                            )
                    )}
                    {data.length > 8 && (
                        <ButtonModal
                            activeModal="product-gallery"
                            className="absolute end-1.5 top-0 z-10 flex aspect-square h-full w-36 items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white"
                        >
                            +{data.length - 8}
                        </ButtonModal>
                    )}

                    <Modal
                        modalName="product-gallery"
                        closeBack
                        component={<ModalProductGallery />}
                        className="max-w-xl"
                    />
                </div>
            </ContainerPrimary>

            <ContainerPrimary className="my-10">
                <p className="text-2xl font-bold text-black">
                    FrequentMentions
                </p>

                <div className="mt-5 flex items-center gap-2">
                    {dataTags.map((item, index) => (
                        <button
                            type="button"
                            key={`product-review-tag-${index}`}
                            className="rounded-lg border border-[#CDCFD2] bg-white px-3 py-2 text-sm capitalize"
                        >
                            {item.name} ({item.review})
                        </button>
                    ))}
                </div>

                <hr className="mt-10 border-t-2 border-[#CDCFD2]" />

                <div className="mt-10 columns-3 gap-5 space-y-5">
                    {dataAllReviews.map((item, index) => (
                        <CardProductReview
                            key={`product-all-review-${index}`}
                            {...item}
                        />
                    ))}
                </div>
            </ContainerPrimary>
        </>
    )
}
