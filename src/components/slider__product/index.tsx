'use client'
import React, { useState } from 'react'
import data from './data'
import { I3DCubeScan, ProfileAdd } from 'iconsax-react'
import ContainerModal from '../container__modal'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '../carousel/NavigationButton'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'

export default function SliderProduct() {
    const [slide, setSlide] = useState(0)
    const [slideMore, setSlideMore] = useState(false)

    return (
        <>
            <div className="flex items-center gap-5">
                {/* image pagination : show on desktop  */}
                <div className="relative hidden flex-col gap-5 lg:flex">
                    {data.map(
                        (item, index) =>
                            index <= 2 && (
                                <button
                                    type="button"
                                    key={`product-mini-slide-${index}`}
                                    className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                                    onClick={() => setSlide(index)}
                                >
                                    <img
                                        src={item}
                                        alt=""
                                        className="h-full w-full"
                                    />
                                </button>
                            )
                    )}
                    <button
                        type="button"
                        className="relative aspect-square w-32 overflow-hidden rounded-2xl border"
                        onClick={() => setSlideMore(true)}
                    >
                        <img src={data[3]} alt="" className="h-full w-full" />

                        <div className="absolute inset-0 z-10 flex h-full w-full items-center justify-center bg-black/40 text-3xl font-bold text-white">
                            +{data.length - 4}
                        </div>
                    </button>
                </div>

                <div className="relative aspect-square w-[37.8125rem] overflow-hidden rounded-2xl">
                    <img src={data[slide]} alt="" className="h-full w-full" />

                    <button
                        type="button"
                        className="absolute start-5 top-5 z-10 flex rounded-lg bg-white px-2.5 py-1.5 text-black shadow"
                    >
                        <ProfileAdd size="24" variant="Bold" />
                        <span className="text-xl font-semibold">
                            Change Model
                        </span>
                    </button>
                    <button
                        type="button"
                        className="absolute end-5 top-5 z-10 flex aspect-square w-12 items-center justify-center rounded-full bg-white text-black shadow"
                    >
                        <I3DCubeScan size="24" variant="Outline" />
                    </button>

                    {/* bullet : show on mobile  */}
                    <div className="absolute bottom-5 start-5 z-10 flex gap-1 lg:hidden">
                        {data.map((item, index) => (
                            <button
                                key={`product-bullet-${index}`}
                                type="button"
                                className={`h-2 ${index == slide ? 'w-6 bg-white' : 'w-2 bg-[#838383]'} rounded-full duration-300`}
                                onClick={() => setSlide(index)}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>

            <ContainerModal
                title={
                    <p className="text-xl font-bold text-[#212121]">
                        Product Gallery
                    </p>
                }
                status={slideMore}
                setStatus={setSlideMore}
                className="max-w-max"
            >
                <div className="relative m-8 mb-0 h-[30rem] w-[36.5rem] overflow-hidden rounded-2xl">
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
                                return `<img src="${data[index]}" class="swiper-pagination-bullet" style="border:1px solid #CDCFD2;display:inline-block;border-radius:1rem;width:6.5rem;height:6.5rem;" alt="" />`
                            },
                            clickable: true,
                        }}
                    >
                        {data.map((item, index) => (
                            <SwiperSlide key={`modal-product-slide-${index}`}>
                                <img src={item} alt="" className="w-full" />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <CarouselNavigationButton
                        nextID="modal-product-slide-nextID"
                        prevID="modal-product-slide-prevID"
                        className="end-10 start-10 z-20 w-auto"
                    />
                </div>

                <div
                    id="product-gallery"
                    className="relative m-8 mt-5 flex items-center gap-4"
                />
            </ContainerModal>
        </>
    )
}
