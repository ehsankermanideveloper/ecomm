'use client'
import Image from 'next/image'

import { useLocale } from 'next-intl'
import { SwiperSlide } from 'swiper/react'

import CarouselProducts from '../carousels/products'
import { Link } from '@/navigation'

export type Brand = {
    slug: string
    id?: string
    name?: string
    href?: string
    title?: string
    description?: string
    code?: number | string
    logo: {
        link: string
    }
}

export type ShopByBrandProps = {
    data: Brand[]
    className?: string
    effect?: 'slide' | 'fade'
    autoplay?: boolean | { delay: number; pauseOnMouseEnter?: boolean }
    breakpoints?: Record<number, { slidesPerView: number }>
    title?: string
}

export default function ShopByBrand({ data, title }: ShopByBrandProps) {
    const locale = useLocale()

    return (
        <div className="pb-8 pt-4">
            <CarouselProducts
                title={title}
                subTitle="برندهای محبوب و مجموعه‌های انحصاری فقط در چهارسوق."
                responsive={{
                    0: { slidesPerView: 2.5, spaceBetween: 16 },
                    320: { slidesPerView: 4.2, spaceBetween: 16 },
                    768: { slidesPerView: 5.5, spaceBetween: 16 },
                    1024: { slidesPerView: 8, spaceBetween: 50 },
                }}
                className="[&_.swiper-slide]:w-[120px] ltr:[&_.swiper-slide]:mr-[50px] rtl:[&_.swiper-slide]:ml-[50px]"
            >
                {data?.map((s, idx) => {
                    const image = (
                        <Image
                            width={200}
                            height={200}
                            src={s?.logo?.link}
                            alt={s?.title || `slide-${idx + 1}`}
                            loading="lazy"
                        />
                    )

                    return (
                        <SwiperSlide
                            key={s.id ?? idx}
                            className="my-2 !flex aspect-square !h-auto items-center overflow-hidden rounded-full border-2 border-white bg-grayscale-100 ring-2 ring-grayscale-100"
                        >
                            <Link
                                //@ts-ignore
                                href={`/brand/${s?.slug}`}
                                aria-label={s?.title || `Slide ${idx + 1}`}
                                className="cursor-pointer"
                            >
                                {image}
                            </Link>
                        </SwiperSlide>
                    )
                })}
            </CarouselProducts>
        </div>
    )
}
