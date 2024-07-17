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
import useLargeScreen from '@/hooks/useLargeScreen'
import ButtonBack from '@/components/button__back'
import ProgressbarProductRating from '@/components/progressbar__product-rating'
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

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
    const largeScreen = useLargeScreen()

    const countCustomerImages = largeScreen ? 8 : 4
    return (
        <>
            <ContainerPrimary>
                {largeScreen && (
                    <div className="my-5">
                        <Breadcrumb data={breadcrumbData} />
                    </div>
                )}

                {!largeScreen && (
                    <div className="relative flex h-20 items-center justify-center text-center text-xl font-semibold">
                        <ButtonBack route="/" className="absolute start-4" />
                        <h3>Customer reviews</h3>
                    </div>
                )}

                {/* number reviews */}
                <div className="flex flex-col gap-8 lg:flex-row lg:gap-20">
                    {/* Product statistics */}
                    <div className="w-full">
                        {largeScreen && (
                            <h3 className="mb-5 text-2xl font-bold text-black">
                                Customer Ratings & Reviews
                            </h3>
                        )}

                        <div className="flex w-full items-center justify-between">
                            <div className="flex w-full flex-col gap-5">
                                {largeScreen ? (
                                    <>
                                        <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                                            4.9 out of 5
                                        </p>

                                        <ReviewCount
                                            rate={4.9}
                                            number={109}
                                            className="text-lg"
                                            sizeStar="24"
                                        />
                                    </>
                                ) : (
                                    <div className="flex w-full items-center justify-between">
                                        <div>
                                            <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                                                4.9 out of 5
                                            </p>

                                            <ReviewCount
                                                rate={4.9}
                                                number={109}
                                                className="text-lg"
                                                sizeStar="24"
                                            />
                                        </div>
                                        <ButtonModal
                                            activeModal="write-review"
                                            className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white"
                                        >
                                            Write a review
                                        </ButtonModal>
                                    </div>
                                )}

                                <ProgressbarProductRating />

                                {largeScreen && (
                                    <div className="mt-5 flex gap-5 text-sm font-semibold">
                                        <ButtonModal
                                            activeModal="write-review"
                                            className="flex h-10 w-32 items-center justify-center rounded-lg border border-[#3570DB] bg-[#3570DB] text-white"
                                        >
                                            Write a review
                                        </ButtonModal>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <CompareReviews />
                </div>

                <hr className="lg:border-1 my-5 border-0 lg:my-10" />
            </ContainerPrimary>

            <ContainerPrimary>
                <div className="mb-4 flex items-center justify-between text-lg lg:text-2xl">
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

                <div className="relative grid w-full grid-cols-4 gap-2.5 lg:grid-cols-8 lg:gap-4">
                    {data.map(
                        (item, index) =>
                            index < countCustomerImages && (
                                <div
                                    key={`product-customer-image-${index}`}
                                    className="relative aspect-square w-full overflow-hidden rounded-2xl border"
                                >
                                    <img
                                        src={'/images/product/phone-1.png'}
                                        alt=""
                                        className="h-full w-full"
                                    />
                                </div>
                            )
                    )}
                    {data.length > countCustomerImages && (
                        <ButtonModal
                            activeModal="product-gallery"
                            className="absolute end-0 top-0 z-10 flex aspect-square h-full items-center justify-center overflow-hidden rounded-2xl border bg-black/40 text-3xl font-bold text-white"
                        >
                            +{data.length - countCustomerImages}
                        </ButtonModal>
                    )}

                    <Modal
                        modalName="product-gallery"
                        closeBack
                        component={<ModalProductGallery />}
                        className="lg:max-w-xl"
                    />
                </div>
            </ContainerPrimary>

            <ContainerPrimary className="my-10 pb-10 lg:p-0">
                <p className="text-xl font-bold text-black lg:text-2xl">
                    FrequentMentions
                </p>

                <div className="mt-2 flex items-center gap-2 overflow-x-auto lg:mt-5">
                    {dataTags.map((item, index) => (
                        <button
                            type="button"
                            key={`product-review-tag-${index}`}
                            className="text-nowrap rounded-lg border border-[#CDCFD2] bg-white px-3 py-2 text-sm capitalize"
                        >
                            {item.name} ({item.review})
                        </button>
                    ))}
                </div>

                <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-center">
                    <p className="text-xl font-bold text-black">351 Reviews</p>

                    <div className="ms-auto flex gap-5 lg:gap-10">
                        <section className="flex items-center gap-2">
                            <label className="text-nowrap text-sm font-medium text-[#3E5D66]">
                                Filter by:
                            </label>
                            <Select defaultValue="all-stars">
                                <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                                    <SelectValue placeholder="All Stars" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="all-stars">
                                            All Stars
                                        </SelectItem>
                                        <SelectItem value="TU">
                                            Türkiye
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </section>

                        <section className="flex items-center gap-2">
                            <label className="text-nowrap text-sm font-medium text-[#3E5D66]">
                                Sort by:
                            </label>
                            <Select defaultValue="most-relevant">
                                <SelectTrigger className="w-full rounded-lg border border-[#ACC6CD] px-3">
                                    <SelectValue placeholder="Most Relevant" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectItem value="most-relevant">
                                            Most Relevant
                                        </SelectItem>
                                        <SelectItem value="TU">
                                            Türkiye
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </section>
                    </div>
                </div>

                <div className="mt-5 columns-1 gap-5 space-y-5 lg:columns-3">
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
