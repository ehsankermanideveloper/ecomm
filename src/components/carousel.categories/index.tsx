'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import data from './data'
import Image from 'next/image'
import Link from 'next/link'

export default function CarouselCategories() {
    return (
        <WidthPrimary>
            <div className="relative my-10 lg:my-20">
                <Swiper
                    modules={[Navigation]}
                    breakpoints={{
                        360: {
                            slidesPerView: 4.5,
                            spaceBetween: 20,
                        },
                        600: {
                            slidesPerView: 5.5,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 6.5,
                            spaceBetween: 20,
                        },
                        1000: {
                            slidesPerView: 7.5,
                            spaceBetween: 32,
                        },
                    }}
                    navigation={{
                        prevEl: '#carousel-cats-prevEl',
                        nextEl: '#carousel-cats-nextEl',
                    }}
                >
                    {data.map((item) => (
                        <SwiperSlide key={`carousel-category-${item}`}>
                            <Link
                                href={`/categories/${item.id}`}
                                className="flex flex-col items-center gap-4"
                            >
                                <div className="relative flex aspect-square w-24 items-center justify-center rounded-full bg-[#FFEDEE] duration-200 lg:w-36 lg:bg-[#EDF6FF]">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        width={96}
                                        height={96}
                                        className="aspect-square w-16 duration-200 lg:w-24"
                                    />
                                </div>
                                <p className="w-[10ch] text-center text-sm font-medium text-black lg:text-xl">
                                    {item.title}
                                </p>
                            </Link>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* navigation button */}
                {false && (
                    <div className="absolute top-1/2 z-10 flex w-full -translate-y-1/2 justify-between">
                        <button
                            type="button"
                            id="carousel-cats-prevEl"
                            className="flex aspect-square w-10 items-center justify-center rounded-full bg-white"
                        >
                            <ArrowLeft2 />
                        </button>
                        <button
                            type="button"
                            id="carousel-cats-nextEl"
                            className="flex aspect-square w-10 items-center justify-center rounded-full bg-white"
                        >
                            <ArrowRight2 />
                        </button>
                    </div>
                )}
            </div>
        </WidthPrimary>
    )
}
