'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'

export default function CarouselCategories() {
    return (
        <ContainerPrimary className="relative mt-10 lg:mt-20">
            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
                    320: {
                        slidesPerView: 3.5,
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
        </ContainerPrimary>
    )
}
