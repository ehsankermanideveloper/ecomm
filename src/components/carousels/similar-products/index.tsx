'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'

export default function CarouselSimilarProducts() {
    const { locale } = useParams()
    return (
        <ContainerPrimary className="mt-10 lg:mt-20">
            <Carousel
                title="Similar items you might like"
                subTitle="Based on what customers bought"
                nextID="similar-products-nextID"
                prevID="similar-products-prevID"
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
                    <SwiperSlide key={`similar-product-slide-${index}`}>
                        <Card {...item} locale={locale} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
