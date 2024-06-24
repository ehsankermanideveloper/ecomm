'use client'
import React from 'react'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import WidthPrimary from '../width.primary'
import data from './data'
import Link from 'next/link'
import { Star1, TruckFast } from 'iconsax-react'

export default function CarouselSparingSaving() {
    return (
        <WidthPrimary>
            <Carousel
                url="#"
                title="Sparing Savign"
                nextEl="spargin-saving-next"
                prevEl="spargin-saving-prev"
                responsive={{
                    breakpoints: {
                        320: {
                            slidesPerView: 2.2,
                            spaceBetween: 20,
                        },
                        1000: {
                            slidesPerView: 4.5,
                            spaceBetween: 30,
                        },
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`spargin-saving-${index}`}>
                        <Link
                            href={'#'}
                            className="relative h-[18.875rem] w-[19.375rem] overflow-hidden rounded-2xl"
                        >
                            <img src={item.image} alt="" />

                            <div className="absolute start-2 top-2 flex flex-col items-center lg:start-4 lg:top-4">
                                {item.colors.map((color) => (
                                    <div
                                        key={color}
                                        className="mt-0.5 aspect-square w-2.5 rounded-full lg:w-3"
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                                +
                            </div>
                        </Link>
                        <div className="flex flex-col gap-2.5 py-4">
                            {item.discount && (
                                <div className="flex items-start gap-2">
                                    <p className="text-lg font-bold text-[#52C96C] lg:text-2xl">
                                        NOW {item.currency}
                                        {item.price}
                                    </p>
                                    <p className="text-sm font-medium text-[#A5A5A5] line-through lg:text-lg">
                                        {item.currency}
                                        {item.price * (item.discount / 100)}
                                    </p>
                                </div>
                            )}

                            {item.fromPrice && item.toPrice && (
                                <div className="text-lg font-bold text-black lg:text-2xl">
                                    From {item.currency}
                                    {item.fromPrice} - {item.currency}
                                    {item.toPrice}
                                </div>
                            )}

                            <p className="text-xs font-medium text-[#666465] lg:text-lg">
                                {item.title}
                            </p>

                            <div className="flex items-center gap-1.5 text-xs font-bold">
                                <Star1 color="#FFC700" size={16} />{' '}
                                <span className="text-black">{item.retes}</span>{' '}
                                <span className="text-[#847379]">
                                    ({item.reviews} Reviews)
                                </span>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-1 rounded-lg bg-[#F5F5F7] px-2 py-1 text-xs font-medium">
                                    <TruckFast size={18} />
                                    {item.shipping}
                                </div>
                                {item.discount && (
                                    <div className="flex h-6 w-10 items-center justify-center rounded-lg bg-[#F02D3A] text-xs font-bold text-white">
                                        {item.discount}%
                                    </div>
                                )}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
