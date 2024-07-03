'use client'
import Carousel from '@/components/carousel'
import WidthPrimary from '@/components/width.primary'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import data from './data'



export default function CarouselCategories() {
    return (
        <WidthPrimary className="relative">
  <div className='text-[#000] text-2xl lg:text-[32px] font-bold w-full text-start'>Shop by Category</div>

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
