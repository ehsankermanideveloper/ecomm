'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import data from '../carousel.sparing.saving/data'
import Link from 'next/link'
import { Star1, TruckFast } from 'iconsax-react'
import BadgeHot from '../ui/Badge.hot'
import ButtonShop from '../ui/button.shop'

export default function CarouselSomeProducts() {
    return (
        <WidthPrimary className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
                <Carousel
                    title="Some Products"
                    nextEl="some-products-nextEl"
                    prevEl="some-products-prevEl"
                    url="#"
                    responsive={{
                        breakpoints: {
                            320: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                        },
                    }}
                >
                    {data.map((item) => (
                        <SwiperSlide key={`spargin-saving-${item.id}`}>
                            <Link
                                href={`/product/${item.id}`}
                                className="relative h-[18.875rem] w-[19.375rem] overflow-hidden rounded-2xl"
                            >
                                <img src={item.image} alt="" />

                                <div className="absolute start-2 top-2 flex flex-col items-center lg:start-4 lg:top-4">
                                    {item.colors.map((color) => (
                                        <div
                                            key={color}
                                            className="mt-0.5 aspect-square w-2.5 rounded-full lg:w-3"
                                            style={{
                                                backgroundColor: color,
                                            }}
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
                                        <p className="me-auto text-sm font-medium text-[#A5A5A5] line-through lg:text-lg">
                                            {item.currency}
                                            {item.price * (item.discount / 100)}
                                        </p>

                                        {item.discount && (
                                            <div className="hidden lg:block">
                                                <BadgeHot>
                                                    {item.discount}% off
                                                </BadgeHot>
                                            </div>
                                        )}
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
                                    <span className="text-black">
                                        {item.retes}
                                    </span>{' '}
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
                                        <div className="lg:hidden">
                                            <BadgeHot>
                                                {item.discount}% off
                                            </BadgeHot>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Carousel>
            </div>

            <div className="relative order-1 lg:order-2 lg:mt-16">
                <img
                    src="/images/landing/banner-3.png"
                    alt=""
                    className="overflow-hidden rounded-[1.25rem]"
                />

                <div className="absolute inset-8">
                    <p className="max-w-[12ch] text-4xl font-black leading-tight text-black">
                        Explore world of technology
                    </p>
                    <ButtonShop url="#" />
                </div>
            </div>
        </WidthPrimary>
    )
}
