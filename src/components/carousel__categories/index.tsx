'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Carousel from '../carousel'
import Card from './card'

export default function CarouselCategories() {
    return (
        <WidthPrimary className="relative mt-10 lg:mt-20">
            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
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
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`carousel-category-${index}`}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
