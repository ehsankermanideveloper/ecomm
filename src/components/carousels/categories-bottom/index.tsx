'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'

export default function CarouselCategoriesBottom() {
    return (
        <ContainerPrimary className="relative mt-10 opacity-30 lg:mt-20">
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
        </ContainerPrimary>
    )
}
