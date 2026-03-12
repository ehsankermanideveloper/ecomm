'use client'
import Button3dImage from '@/components/buttons/3d-image'
import ButtonChangeModel from '@/components/buttons/change-model'
import CarouselPagination from '@/components/carousels/carousel/Pagination'
import Image from '@/components/image'
import { Galleries } from '@/components/product/type'
import useProductData from '@/queries/product/useProductData'
import { useLocale } from 'next-intl'
import { Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type SliderProductMobileProps = {
    galleries: Galleries[]
}

export default function GalleryMobile({ galleries }: SliderProductMobileProps) {
    const locale = useLocale()
    const dir = locale === 'fa-AF' || locale === 'ps' ? 'rtl' : 'ltr'
    const { product, suggestedInstance } = useProductData()
    const galleriesNew =
        suggestedInstance?.gallery ??
        suggestedInstance?.template?.gallery ??
        product?.galleries ??
        galleries

    return (
        <div className="relative md:hidden">
            <Swiper
                slidesPerView={1}
                modules={[Pagination]}
                pagination={{
                    el: '#slider-product-mobile',
                }}
                style={{
                    aspectRatio: 1.24375 / 1,
                }}
                dir={dir}
            >
                {galleriesNew?.map((item, index) => (
                    <SwiperSlide
                        key={`slider-product-mobile-${index}`}
                        className="overflow-hidden rounded-2xl"
                    >
                        <figure className="h-full w-full">
                            <Image
                                src={item?.file?.link}
                                priority={false}
                                width={600}
                                height={600}
                                h_={500}
                                w_={500}
                                className="mx-auto h-full w-auto"
                                alt={item.file?.altText || product?.name || ''}
                            />
                        </figure>
                    </SwiperSlide>
                ))}

                <CarouselPagination
                    paginateID="slider-product-mobile"
                    style={1}
                    className="bottom-1 start-[45%]"
                />
            </Swiper>

            {false && (
                <>
                    <ButtonChangeModel className="absolute start-4 top-4 z-10" />
                    <Button3dImage className="absolute end-4 top-4 z-10" />
                </>
            )}
        </div>
    )
}
