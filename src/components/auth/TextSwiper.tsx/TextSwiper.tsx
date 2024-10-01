'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules'
import ContainerPrimary from '@/components/containers/primary'

import 'swiper/css/effect-fade'

import CarouselPagination from '../../carousels/carousel/Pagination'
import CarouselNavigationButton from '../../carousels/carousel/NavigationButton'

export default function TextSwiper() {
    const data = [
        'Create an account and start saving money1',
        'Create an account and start saving money2',
        'Create an account and start saving money3',
        'Create an account and start saving money4',
        'Create an account and start saving money5',
        'Create an account and start saving money6',
    ]

    return (
        <ContainerPrimary className="mt-5 w-[90rem]">
            <Swiper
                modules={[Navigation, Pagination, EffectFade, Autoplay]}
                slidesPerView={1}
                speed={2000}
                loop
                autoplay={{
                    delay: 200,
                    disableOnInteraction: true,
                }}
                pagination={{
                    el: '#pagination-style-TextSwiperAuth',
                    clickable: true,
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={`login-slider-${index}`}>
                        <p className="max-w-[31.25rem] pb-20 text-[2.5rem] font-bold">
                            {item}
                        </p>
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselPagination
                paginateID="pagination-style-TextSwiperAuth"
                style={2}
            />
        </ContainerPrimary>
    )
}
