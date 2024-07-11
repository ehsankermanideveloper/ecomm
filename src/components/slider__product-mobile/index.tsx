import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import CarouselPagination from '../carousel/Pagination'
import ButtonChangeModel from '../button__change-model'
import Button3dImage from '../button__3d-image'

const data = [
    '/images/product/product-1.png',
    '/images/product/product-2.png',
    '/images/product/product-3.png',
    '/images/product/product-4.png',
]

export default function SliderProductMobile() {
    return (
        <div className="relative">
            <Swiper
                slidesPerView={1}
                modules={[Pagination]}
                pagination={{
                    el: '#slider-product-mobile',
                }}
                style={{
                    aspectRatio: 1.24375 / 1,
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide
                        key={`slider-product-mobile-${index}`}
                        className="overflow-hidden rounded-2xl"
                    >
                        <img src={item} className="w-full" />
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselPagination
                paginateID="slider-product-mobile"
                style={1}
                className="bottom-3 start-4"
            />

            <ButtonChangeModel className="absolute start-4 top-4 z-10" />
            <Button3dImage className="absolute end-4 top-4 z-10" />
        </div>
    )
}
