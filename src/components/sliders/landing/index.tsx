'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, EffectFade } from 'swiper/modules'
import ContainerPrimary from '@/components/containers/primary'

import 'swiper/css/effect-fade'
import data from './data'
// import Slide from './slide'
import CarouselPagination from '../../carousels/carousel/Pagination'
import CarouselNavigationButton from '../../carousels/carousel/NavigationButton'
import { Link } from '@/navigation'

export default function SliderLanding() {
    return (
        <ContainerPrimary className="relative mt-5">
            <Swiper
                modules={[Navigation, Pagination, EffectFade]}
                effect="fade"
                slidesPerView={1}
                navigation={{
                    nextEl: '#slider-nextID',
                    prevEl: '#slider-prevID',
                }}
                pagination={{
                    el: '#pagination-slider',
                    clickable: true,
                }}
            >
                {data?.map((item, index) => (
                    <SwiperSlide key={`landing-slider-${index}`}>
                        {/* <Slide {...item} /> */}
                        <Link href={`/search/ec-1729344981802-Paint-Palette`}>
                            <img
                                src="/images/banners/1.png"
                                className="w-full"
                                alt=""
                            />
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselNavigationButton
                prevID="slider-prevID"
                nextID="slider-nextID"
                className="bottom-10 end-16 top-auto w-auto gap-3"
            />

            <CarouselPagination paginateID="pagination-slider" style={1} />
        </ContainerPrimary>
    )
}
