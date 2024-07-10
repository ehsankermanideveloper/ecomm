'use client'
import React from 'react'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import ContainerPrimary from '../container__primary'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'

export default function CarouselSparingSaving() {
    const { locale } = useParams()
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                url="#"
                title="Best Seller Of Month"
                nextID="best-seller-nextID"
                prevID="best-seller-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.8,
                        spaceBetween: 12,
                    },
                    1024: {
                        slidesPerView: 4.5,
                        spaceBetween: 30,
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`spargin-saving-${index}`}>
                        <Card {...item} locale={locale} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
