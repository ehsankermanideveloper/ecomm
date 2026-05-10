'use client'
import CarouselNavigationButton from '@/components/carousels/carousel/NavigationButton'
import { Product } from '@/components/product/type'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
type ModalProductGalleryProps = {
    defaultIndex?: number
    gallery?:
        | {
              id: string
              file: {
                  id: string
                  link: string
              }
          }[]
        | Product['galleries']
}
export default function ModalProductGallery({
    defaultIndex = 0,
    gallery = [],
}: ModalProductGalleryProps) {
    const t = useTranslations()
    return (
        <div className="relative flex h-dvh flex-col overflow-y-auto rounded-2xl lg:h-full">
            <style>{`#productGallery>img {
                    --swiper-pagination-bullet-width: 104px;
                    --swiper-pagination-bullet-height: 104px;
                    --swiper-pagination-bullet-border-radius: 1rem;
                    --swiper-pagination-bullet-inactive-opacity: 0.4;
                    border:1px solid #CDCFD2;
                }`}</style>
            <div className="border-[#ddd] px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-xl font-bold text-[#212121] lg:text-start">
                    {t('product-gallery')}
                </p>
            </div>

            <div className="relative mt-auto aspect-square max-h-[65vh] rounded-2xl px-6 lg:mt-5 lg:flex-1">
                <Swiper
                    initialSlide={defaultIndex}
                    modules={[Navigation, EffectFade, Pagination]}
                    // effect="fade"
                    slidesPerView={1}
                    navigation={{
                        nextEl: '#modal-product-slide-nextID',
                        prevEl: '#modal-product-slide-prevID',
                    }}
                    pagination={{
                        el: '#productGallery',
                        renderBullet: (index, className) => {
                            let url = gallery?.[index]?.file?.link
                            return `<img src="${url}" class="swiper-pagination-bullet" srcset="${url}" />`
                        },
                        clickable: true,
                    }}
                >
                    {gallery?.map(({ file }) => (
                        <SwiperSlide
                            className=""
                            key={`modal-product-slide-${file.link}`}
                        >
                            <Image
                                loading="lazy"
                                src={file?.link}
                                priority={false}
                                alt=""
                                width={1000}
                                height={1000}
                                quality={100}
                                className="mx-auto my-auto h-full max-h-[500px] w-full max-w-[500px]"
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

            <div className="relative mb-auto mt-4 flex-grow overflow-x-auto px-4 lg:mx-6 lg:mb-4 lg:p-0">
                <div
                    id="productGallery"
                    className="mb-6 flex"
                    style={{
                        width: gallery?.length > 0 ? gallery?.length * 112 : 0,
                    }}
                />
            </div>
        </div>
    )
}
