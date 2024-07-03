'use client'
import Carousel from '@/components/carousel'
import WidthPrimary from '@/components/width.primary'
import { SwiperSlide } from 'swiper/react'
import Card from './card'
import data from './data'



export default function TopTechBrands() {
    return (
        <WidthPrimary className="relative">
  <div className='text-[#000] text-2xl lg:text-[32px] font-bold w-full text-start'>TopTechBrands</div>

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
        </WidthPrimary>
    )
}
