'use client'
import Carousel from '@/components/carousels/carousel'
import ContainerPrimary from '@/components/containers/primary'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import data from './data'

export default function TopTechBrands() {
    return (
        <ContainerPrimary className="relative flex flex-col gap-2 lg:gap-11">
            <div className="w-full text-start text-2xl font-bold text-[#000] lg:text-[32px]">
                TopTechBrands
            </div>

            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
                    320: {
                        slidesPerView: 4.5,
                        spaceBetween: 16,
                    },
                    1000: {
                        slidesPerView: 8.5,
                        spaceBetween: 24,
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
