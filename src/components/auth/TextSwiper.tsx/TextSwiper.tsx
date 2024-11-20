'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules'
import ContainerPrimary from '@/components/containers/primary'

import 'swiper/css/effect-fade'

import CarouselPagination from '../../carousels/carousel/Pagination'
import { useParams } from 'next/navigation'

export default function TextSwiper() {
    const { local } = useParams()
    const data =
        local === 'en'
            ? [
                  'Create an account and start saving money 1',
                  'Create an account and start saving money 2',
                  'Create an account and start saving money 3',
                  'Create an account and start saving money 4',
                  'Create an account and start saving money 5',
                  'Create an account and start saving money 6',
              ]
            : [
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 1',
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 2',
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 3',
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 4',
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 5',
                  'یک حساب ایجاد کنید و شروع به پس انداز پول کنید 6',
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
