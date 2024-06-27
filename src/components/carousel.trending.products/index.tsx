'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import BadgeOffer from '../ui/Badge.offer'
import Link from 'next/link'
import data from './data'
import OfferPrice from '../offerPrice'

export default function CarouselTrendingProducts() {
    return (
        <WidthPrimary className="mt-10">
            <Carousel
                title="Trending Products"
                url="#"
                nextEl="trending-porducts-nextEl"
                prevEl="trending-products-prevEl"
                responsive={{
                    breakpoints: {
                        320: {
                            spaceBetween: 10,
                            slidesPerView: 2.1,
                        },
                        1000: {
                            spaceBetween: 20,
                            slidesPerView: 4,
                        },
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`trending-card-${index}`}>
                        <Link
                            href={`/product/${item.id}`}
                            className="flex flex-col overflow-hidden rounded-[1.25rem] border-2 border-[#F5F5F7]"
                        >
                            <div className="relative">
                                <img src={item.gallery[0]} className="w-full" />

                                {item.video && (
                                    <div className="absolute inset-0 z-10 flex h-full w-full items-center justify-center">
                                        <img
                                            src="/images/icons/video.svg"
                                            alt="video.svg"
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="flex items-start gap-3 rounded-b-[1.25rem] bg-white p-3">
                                <img
                                    src={item.gallery[1]}
                                    alt=""
                                    className="h-auto w-14"
                                />

                                <div>
                                    <div className="flex gap-2">
                                        <span className="text-base font-bold text-[#52C96C] lg:text-xl">
                                            NOW {item.currency}
                                            {item.price}
                                        </span>
                                        <OfferPrice
                                            price={item.price}
                                            discount={item.discount}
                                            currency={item.currency}
                                            className="me-auto hidden lg:block"
                                        />
                                        <BadgeOffer discount={item.discount} />
                                    </div>

                                    <OfferPrice
                                        price={item.price}
                                        discount={item.discount}
                                        currency={item.currency}
                                        className="me-auto lg:hidden"
                                    />
                                    <p className="text-xs font-medium text-[#A5A5A5] lg:text-sm">
                                        Flare Yoga Pants for Women
                                        ButteryLeggings ....
                                    </p>
                                </div>
                            </div>
                        </Link>
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
