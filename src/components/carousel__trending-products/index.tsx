'use client'
import React from 'react'
import WidthPrimary from '../width.primary'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'

export default function CarouselTrendingProducts() {
    return (
        <WidthPrimary className="mt-10">
            <Carousel
                title="Trending Products"
                url="#"
                nextID="trending-porducts-nextID"
                prevID="trending-products-prevID"
                responsive={{
                    320: {
                        spaceBetween: 10,
                        slidesPerView: 2.1,
                    },
                    1000: {
                        spaceBetween: 20,
                        slidesPerView: 4,
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`trending-card-${index}`}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
