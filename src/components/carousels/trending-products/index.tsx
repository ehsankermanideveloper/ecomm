'use client'
import React, { useState } from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'

export default function CarouselTrendingProducts() {
    const [activeSlide, setActiveSlide] = useState<number>(0)
    return (
        <ContainerPrimary className="mt-10 opacity-30">
            <Carousel
                title="Trending Products"
                url="#"
                nextID="trending-porducts-nextID"
                prevID="trending-products-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.5,
                        spaceBetween: 12,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 20,
                    },
                }}
                onSlideChange={(e) => {
                    setActiveSlide(e.activeIndex)
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`trending-card-${index}`}>
                        {/* <Card {...item} activeSlide={activeSlide === index} /> */}
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
