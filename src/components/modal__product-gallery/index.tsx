'use client'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '../carousel/NavigationButton'
import Image from '../image'

type Props = {
    galleries?: {
        id: string
        priority: number
        file: {
            mimeType: 'image/jpeg'
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
}

export default function ModalProductGallery({ galleries }: Props) {
    return (
        <div className="relative flex h-dvh flex-col lg:h-auto">
            <div className="border-[#ddd] px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-xl font-bold text-[#212121] lg:text-start">
                    Product Gallery
                </p>
            </div>

            <div className="relative mx-6 mt-auto aspect-square overflow-hidden rounded-2xl lg:mt-5 lg:flex-1">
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
                        renderBullet: (index, className) => {
                            let url = galleries[index].file.link

                            return `<div class="swiper-pagination-bullet" style="border:1px solid #CDCFD2; background-image:url(${url}); background-size:cover; background-position:center center; background-repeat: no-repeat;"></div>`
                        },
                        clickable: true,
                    }}
                >
                    {galleries.map(({ priority, file }, index) => (
                        <SwiperSlide key={`modal-product-slide-${index}`}>
                            <Image
                                src={file.link}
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

            <div className="scroll-0 mb-auto mt-4 grow overflow-x-auto px-4 lg:mx-6 lg:p-0">
                <div
                    id="product-gallery"
                    className="mb-6 flex"
                    style={{
                        width: galleries.length * 112,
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
        </div>
    )
}
