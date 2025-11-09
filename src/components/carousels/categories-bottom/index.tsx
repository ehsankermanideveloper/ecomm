'use client'
import React, { useId } from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'

export default function CarouselCategoriesBottom() {
    const id = useId()
    return (
        <ContainerPrimary className="relative">
            <Carousel
                nextID="cats-bottom-nextID"
                prevID="cats-bottom-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.3,
                        spaceBetween: 12,
                    },
                    992: {
                        slidesPerView: 4,
                        spaceBetween: 24,
                    },
                }}
            >
                {data?.map((item, index) => (
                    <SwiperSlide key={id + index}>
                        <Card {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
