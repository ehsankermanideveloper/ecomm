'use client'
import React from 'react'
import WidthPrimary from '../width__primary'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Carousel from '../carousel'
import Card from './card'

export default function CarouselCategoriesBottom() {
    return (
        <WidthPrimary className="relative mt-10 lg:mt-20">
            <Carousel
                nextID="cats-bottom-nextID"
                prevID="cats-bottom-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.8,
                        spaceBetween: 12,
                    },
                    1000: {
                        slidesPerView: 4.1,
                        spaceBetween: 20,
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
