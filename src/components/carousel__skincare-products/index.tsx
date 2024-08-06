'use client'
import { SwiperSlide } from 'swiper/react'
import CardProductSkincare from '../card__product-skincare'
import Carousel from '../carousel'
import ContainerPrimary from '../container__primary'
import data from './data'

export default function CarouselSkinCareProducts() {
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
                        <CardProductSkincare {...item} />
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
