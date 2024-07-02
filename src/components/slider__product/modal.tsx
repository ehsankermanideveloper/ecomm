'use client'
import React, { useRef } from 'react'
import WidthPrimary from '../width__primary'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, EffectFade } from 'swiper/modules'
import { useOnClickOutside } from 'usehooks-ts'

import 'swiper/css/effect-fade'
import CarouselNavigationButton from '../carousel/NavigationButton'

export default function ModalProductSlider({ data, closeFn }) {
    const ref = useRef(null)

    useOnClickOutside(ref, () => closeFn(false))
    return (
        <div className="fixed inset-0 z-20 flex items-center bg-black/40">
            <WidthPrimary className="relative">
                <div ref={ref}>
                    <div className="h-96 overflow-hidden">
                        <Swiper
                            modules={[Navigation, EffectFade]}
                            effect="fade"
                            slidesPerView={1}
                            navigation={{
                                nextEl: '#modal-product-slide-nextID',
                                prevEl: '#modal-product-slide-prevID',
                            }}
                        >
                            {data.map((item, index) => (
                                <SwiperSlide
                                    key={`modal-product-slide-${index}`}
                                >
                                    <img src={item} alt="" className="w-full" />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <CarouselNavigationButton
                        nextID="modal-product-slide-nextID"
                        prevID="modal-product-slide-prevID"
                        className="z-20"
                    />
                </div>
            </WidthPrimary>
        </div>
    )
}
