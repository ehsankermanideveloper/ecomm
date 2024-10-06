'use client'
import useProductData from '@/queries/product/useProductData'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '@/components/carousels/carousel/NavigationButton'
import Image from '@/components/image'
import './index.css'

export default function ModalProductGallery() {
    const { product } = useProductData()

    const galleries = product?.galleries

    return (
        <div className="relative flex h-dvh flex-col overflow-y-auto rounded-2xl shadow-lg-dark lg:h-full">
            <div className="border-[#ddd] px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-xl font-bold text-[#212121] lg:text-start">
                    Product Gallery
                </p>
            </div>

            <div className="relative mt-auto aspect-square rounded-2xl px-6 lg:mt-5 lg:flex-1">
                <Swiper
                    modules={[Navigation, EffectFade, Pagination]}
                    effect="fade"
                    slidesPerView={1}
                    navigation={{
                        nextEl: '#modal-product-slide-nextID',
                        prevEl: '#modal-product-slide-prevID',
                    }}
                    pagination={{
                        el: '#productGallery',
                        renderBullet: (index, className) => {
                            let url = galleries?.[index]?.file?.link

                            return `<div class="swiper-pagination-bullet" style="background-image:url(${url})"></div>`
                        },
                        clickable: true,
                    }}
                >
                    {galleries?.map(({ priority, file }, index) => (
                        <SwiperSlide key={`modal-product-slide-${index}`}>
                            <Image
                                src={file?.link}
                                alt=""
                                width={605}
                                height={605}
                                className="h-full w-full"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>

                <CarouselNavigationButton
                    nextID="modal-product-slide-nextID"
                    prevID="modal-product-slide-prevID"
                    className="end-10 start-10 z-20 w-auto"
                />
            </div>

            <div className="scroll-0 relative mb-auto mt-4 flex-grow overflow-x-auto px-4 lg:mx-6 lg:p-0">
                <div
                    id="productGallery"
                    className="mb-6 flex"
                    style={{
                        width: galleries?.length * 112,
                    }}
                />
            </div>
        </div>
    )
}
