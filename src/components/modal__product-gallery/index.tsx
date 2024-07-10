'use client'
import React from 'react'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '../carousel/NavigationButton'
import data from '@/components/slider__product/data'

export default function ModalProductGallery() {
    return (
        <>
            <div className="border-b border-[#ddd] px-4 py-2">
                <p className="text-xl font-bold text-[#212121]">
                    Product Gallery
                </p>
            </div>

            <div className="relative mx-6 mt-5 aspect-square flex-1 overflow-hidden rounded-2xl">
                <Swiper
                    modules={[Navigation, EffectFade, Pagination]}
                    effect="fade"
                    slidesPerView={1}
                    navigation={{
                        nextEl: '#modal-product-slide-nextID',
                        prevEl: '#modal-product-slide-prevID',
                    }}
                    pagination={{
                        el: '#product-gallery',
                        renderBullet(index, className) {
                            return `<div class="swiper-pagination-bullet" style="border:1px solid #CDCFD2; background-image:url(${data[index]}); background-size:cover; background-position:center center; background-repeat: no-repeat;"></div>`
                        },
                        clickable: true,
                    }}
                >
                    {data.map((item, index) => (
                        <SwiperSlide key={`modal-product-slide-${index}`}>
                            <img src={item} alt="" className="h-full w-full" />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <CarouselNavigationButton
                    nextID="modal-product-slide-nextID"
                    prevID="modal-product-slide-prevID"
                    className="end-10 start-10 z-20 w-auto"
                />
            </div>

            <div className="mx-6 mt-4 flex-1 overflow-x-auto">
                <div
                    id="product-gallery"
                    className="mb-6 flex"
                    style={{
                        width: data.length * 112,
                    }}
                />
            </div>

            <style jsx>{`
                #product-gallery {
                    --swiper-pagination-bullet-width: 104px;
                    --swiper-pagination-bullet-height: 104px;
                    --swiper-pagination-bullet-border-radius: 1rem;
                    --swiper-pagination-bullet-inactive-opacity: 0.4;
                }
            `}</style>
        </>
    )
}
