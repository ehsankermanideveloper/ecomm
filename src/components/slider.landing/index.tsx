'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectFade } from 'swiper/modules'
import WidthPrimary from '@/components/width.primary'
import Image from 'next/image'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'

import 'swiper/css/effect-fade'
import Link from 'next/link'

export default function SliderLanding() {
    return (
        <WidthPrimary>
            <div className="relative my-5">
                <Swiper
                    modules={[Navigation, Pagination, EffectFade]}
                    effect="fade"
                    slidesPerView={1}
                    navigation={{
                        nextEl: '#slider-prevEl',
                        prevEl: '#slider-nextEl',
                    }}
                    pagination={{
                        el: '.pagination-slider',
                        clickable: true,
                    }}
                >
                    {[
                        '/images/landing/slider-1.png',
                        '/images/landing/slider-1.png',
                    ].map((item, index) => (
                        <SwiperSlide key={`landing-slider-${index}`}>
                            <div
                                className="relative flex h-[12.5rem] w-full items-center overflow-hidden rounded-[1.25rem] bg-cover bg-center bg-no-repeat duration-300 lg:h-[21rem]"
                                style={{
                                    backgroundImage: `url(${item})`,
                                }}
                            >
                                <div className="ms-5 text-white lg:ms-28">
                                    <p className="text-sm font-medium lg:text-[2rem] lg:leading-tight">
                                        All spring things
                                    </p>
                                    <p className="text-2xl font-bold lg:text-[4rem] lg:leading-tight">
                                        New & trendly
                                    </p>
                                    <Link
                                        href={''}
                                        className="text-sm font-medium underline lg:text-base lg:leading-tight"
                                    >
                                        Shop Now
                                    </Link>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                <div
                    id="landing-slider-top-navigation"
                    className="absolute bottom-5 end-10 z-10 hidden items-center gap-3 text-white lg:flex"
                >
                    <button
                        type="button"
                        id="slider-nextEl"
                        className="flex aspect-square w-12 items-center justify-center rounded-full bg-white text-[#292D32]"
                    >
                        <ArrowLeft2 />
                    </button>
                    <button
                        id="slider-prevEl"
                        type="button"
                        className="flex aspect-square w-12 items-center justify-center rounded-full bg-white text-[#292D32]"
                    >
                        <ArrowRight2 />
                    </button>
                </div>

                <div
                    id="landing-slider-top-pagination"
                    className="absolute bottom-5 start-10 z-10"
                >
                    <div className="pagination-slider" />
                </div>
            </div>
        </WidthPrimary>
    )
}
