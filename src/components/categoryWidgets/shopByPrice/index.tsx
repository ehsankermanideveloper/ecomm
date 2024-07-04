'use client'
import Carousel from '@/components/carousel'
import WidthPrimary from '@/components/width__primary'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import data from './data'

export default function index() {
    return (
        <WidthPrimary className="relative flex flex-col gap-8">
            <div className="w-full text-start text-[32px] font-bold text-[#000]">
                Shop by Price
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
        </WidthPrimary>
    )
}
