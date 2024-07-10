'use client'
import Carousel from '@/components/carousel'
import ContainerPrimary from '@/components/container__primary'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import data from './data'

export default function CarouselCategories() {
    return (
        <ContainerPrimary className="relative flex flex-col gap-2 lg:gap-11">
            <div className="w-full text-start text-2xl font-bold text-[#000] lg:text-[32px]">
                Shop by Category
            </div>

            <Carousel
                nextID="carousel-cats-nextID"
                prevID="carousel-cats-prevID"
                responsive={{
                    320: {
                        slidesPerView: 3.5,
                        spaceBetween: 20,
                    },
                    1000: {
                        slidesPerView: 7.5,
                        spaceBetween: 32,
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
