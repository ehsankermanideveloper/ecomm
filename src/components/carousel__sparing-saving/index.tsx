'use client'
import React from 'react'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import WidthPrimary from '../width.primary'
import data from './data'
import Card from './card'

export default function CarouselSparingSaving() {
    return (
        <WidthPrimary className="mt-10 lg:mt-20">
            <Carousel
                url="#"
                title="Best Seller Of Month"
                nextID="best-seller-nextID"
                prevID="best-seller-prevID"
                responsive={{
                    320: {
                        slidesPerView: 2.2,
                        spaceBetween: 20,
                    },
                    1000: {
                        slidesPerView: 4.5,
                        spaceBetween: 30,
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`spargin-saving-${index}`}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
