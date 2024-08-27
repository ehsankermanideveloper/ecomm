'use client'
import { SwiperSlide } from 'swiper/react'
import data from './data'
import ContainerPrimary from '@/components/containers/primary'
import Carousel from '@/components/carousels/carousel'
import CardProductSkincare from '@/components/cards/product-skincare'

export default function CarouselSkinCareProducts() {
    return (
        <ContainerPrimary className="mt-10 opacity-30 lg:mt-20">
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
                        <CardProductSkincare {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
