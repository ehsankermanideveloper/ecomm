'use client'
import React from 'react'

import { SwiperSlide } from 'swiper/react'
import Card, { CardProps } from './card'
import { useParams } from 'next/navigation'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
export { data1 as carouselData } from './data'

export type ProductCarouselProps = {
    products: CardProps[]
    title: string
}

export default function ProductsCarousel({
    products,
    title,
}: ProductCarouselProps) {
    const { locale } = useParams()
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                url="#"
                title={title}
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
                {products.map((item, index) => (
                    <SwiperSlide key={`spargin-saving-${index}`}>
                        <Card {...item} locale={locale} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
