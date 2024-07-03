'use client'
import React from 'react'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'
import WidthPrimary from '../width__primary'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'

export default function CarouselProductCustomerImages() {
    const { locale } = useParams()
    return (
        <WidthPrimary className="mt-10 lg:mt-20">
            <Carousel
                title="Customer images"
                url="#"
                nextID="product-customer-images-nextID"
                prevID="product-customer-images-prevID"
                responsive={{
                    320: {
                        slidesPerView: 1.8,
                        spaceBetween: 12,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 30,
                    },
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`product-customer-images-slide-${index}`}>
                        <Card {...item} locale={locale} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </WidthPrimary>
    )
}
