'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import data from '../carousel.sparing.saving/data'
import Link from 'next/link'
import { Star1, TruckFast } from 'iconsax-react'
import BadgeOffer from '../ui/Badge.offer'
import Banner from '../banner'
import ProductCard1 from '../product.card.1'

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
                    {data.map((item, index) => (
                        <SwiperSlide key={`spargin-saving-${index}`}>
                            <ProductCard1 {...item} />
                        </SwiperSlide>
                    ))}
                </Carousel>
            </div>

            <div className="relative order-1 lg:order-2 lg:mt-16">
                <Banner
                    image="/images/landing/banner-3.png"
                    title="Explore world of technology"
                    title-width="12ch"
                    url=""
                />
            </div>
        </WidthPrimary>
    )
}
