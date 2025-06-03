'use client'
import ButtonShowMoreLess from '@/components/buttons/show-more-less'
import CardProductReview from '@/components/cards/product-review'

import useReviews from '@/queries/reviews/useReviews'
import { useTranslations } from 'next-intl'
import { useParams } from 'next/navigation'
import { useState } from 'react'
import { SwiperSlide, Swiper } from 'swiper/react'

const dataTags = [
    { name: 'price', review: 20 },
    { name: 'material', review: 100 },
    { name: 'size', review: 3 },
    { name: 'appearance', review: 53 },
    { name: 'comfort', review: 15 },
    { name: 'fit', review: 15 },
]

export default function AllReviews() {
    const t = useTranslations()
    const { slug } = useParams()
    const [more, setMore] = useState(3)

    const { status, data } = useReviews(slug as string)

    return (
        <div>
            <p className="mt-5 text-2xl font-bold text-black">{t('reviews')}</p>
            {false && (
                <div className="opacity-30">
                    <div className="mt-5 flex items-center gap-2">
                        {dataTags.map((item, index) => (
                            <button
                                type="button"
                                key={`product-review-tag-${index}`}
                                className="rounded-lg border border-border-primary bg-white px-3 py-2 text-sm capitalize"
                            >
                                {item.name} ({item.review})
                            </button>
                        ))}
                    </div>

                    <hr className="mt-10 border-t-2 border-border-primary" />
                </div>
            )}

            <div className="w-full p-2">
                <Swiper
                    title={t('reviews')}
                    breakpoints={{
                        320: {
                            slidesPerView: 1.2,
                            spaceBetween: 8,
                        },
                        420: {
                            slidesPerView: 1.2,
                            spaceBetween: 8,
                        },
                        768: {
                            slidesPerView: 1,
                            spaceBetween: 12,
                        },
                        992: {
                            slidesPerView: 2,
                            spaceBetween: 16,
                        },
                        1024: {
                            slidesPerView: 2,
                            spaceBetween: 30,
                        },
                    }}
                >
                    {status &&
                        data?.result?.map(
                            (item, index) =>
                                index < more && (
                                    <SwiperSlide key={`product-${index}`}>
                                        <CardProductReview
                                            className="w-full min-w-[200px]"
                                            key={`product-all-review-${index}`}
                                            {...item}
                                        />
                                    </SwiperSlide>
                                )
                        )}
                </Swiper>
            </div>

            {(data?.result?.length ?? 0) > 4 && (
                <ButtonShowMoreLess
                    setter={setMore}
                    lessCount={4}
                    moreCount={data?.result?.length ?? 0}
                />
            )}
        </div>
    )
}
