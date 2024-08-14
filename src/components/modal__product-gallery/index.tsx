'use client'
import './index.css'
import { EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '../carousel/NavigationButton'
import Image from '../image'
import { Galleries } from './type'
import { useQuery } from '@tanstack/react-query'
import productSlugId from '@/queries/product/productSlugId'
import { useParams } from 'next/navigation'

type Props = {
    galleries?: Galleries[]
}

export default function ModalProductGallery({}: Props) {
    const { slug } = useParams()

    const { data: product } = useQuery({
        queryKey: ['product-id-slug', slug[0], slug[0]],
        queryFn: async () => await productSlugId(slug[0], slug[0]),
    })

    const galleries = product?.result?.product?.galleries

    return (
        <div className="relative flex h-dvh flex-col rounded-2xl shadow-lg-dark lg:h-auto">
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
                            let url = galleries[index]?.file.link

                            return `<div class="swiper-pagination-bullet" style="background-image:url(${url})"></div>`
                        },
                        clickable: true,
                    }}
                >
                    {galleries?.map(({ priority, file }, index) => (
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

            <div className="scroll-0 relative mb-auto mt-4 flex-grow overflow-x-auto px-4 lg:mx-6 lg:p-0">
                <div
                    id="product-gallery"
                    className="mb-6 flex"
                    style={{
                        width: galleries?.length * 112,
                    }}
                />
            </div>
        </div>
    )
}
