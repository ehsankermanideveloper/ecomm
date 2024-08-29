'use client'
import React from 'react'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import Card from './card'
import { useParams } from 'next/navigation'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
import ButtonModal from '@/components/buttons/modal'

export default function CarouselProductCustomerImages() {
    const { locale } = useParams()
    return (
        <ContainerPrimary className="relative mt-10 opacity-30 lg:mt-20">
            <Carousel
                title="Customer images"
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
            <ButtonModal
                activeModal="customer-images"
                className="absolute end-0 top-2 font-medium underline underline-offset-2 lg:text-2xl"
            >
                View All
            </ButtonModal>
        </ContainerPrimary>
    )
}
