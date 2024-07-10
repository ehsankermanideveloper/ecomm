'use client'
import React from 'react'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import ContainerPrimary from '../container__primary'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'

export default function CarouselSkinCareProducts() {
    const { locale } = useParams()
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                url="#"
                title="SkinCare Products"
                nextID="spargin-saving-next"
                prevID="spargin-saving-prev"
                responsive={{
                    320: {
                        slidesPerView: 1.8,
                        spaceBetween: 12,
                    },
                    1024: {
                        slidesPerView: 4.5,
                        spaceBetween: 20,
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
