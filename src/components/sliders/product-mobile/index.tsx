import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import CarouselPagination from '../../carousels/carousel/Pagination'
import ButtonChangeModel from '../../buttons/change-model'
import Button3dImage from '../../buttons/3d-image'
import useProductData from '@/hooks/useProductData'
import Image from '@/components/image'

const data = [
    '/images/product/product-1.png',
    '/images/product/product-2.png',
    '/images/product/product-3.png',
    '/images/product/product-4.png',
]

export default function SliderProductMobile() {
    const { product } = useProductData()
    const galleries = product?.galleries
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
                {galleries?.map((item, index) => (
                    <SwiperSlide
                        key={`slider-product-mobile-${index}`}
                        className="overflow-hidden rounded-2xl"
                    >
                        <Image
                            src={item?.file?.link}
                            width={600}
                            height={600}
                            className="w-full"
                            alt={''}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            <CarouselPagination
                paginateID="slider-product-mobile"
                style={1}
                className="bottom-3 start-4"
            />

            <ButtonChangeModel className="absolute start-4 top-4 z-10 opacity-30" />
            <Button3dImage className="absolute end-4 top-4 z-10 opacity-30" />
        </div>
    )
}
