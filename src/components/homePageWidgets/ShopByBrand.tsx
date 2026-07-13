'use client'
import Image from '@/components/image'

import { SwiperSlide } from 'swiper/react'

import { Link } from '@/navigation'
import CarouselProducts from '../carousels/products'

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
    subTitle?: string
}

export default function ShopByBrand({
    data,
    title,
    subTitle,
}: ShopByBrandProps) {
    return (
        <section className="pb-8 pt-4" aria-label={title}>
            <CarouselProducts
                title={title}
                subTitle={subTitle}
                responsive={{
                    0: { slidesPerView: 2.5, spaceBetween: 16 },
                    320: { slidesPerView: 4.2, spaceBetween: 16 },
                    768: { slidesPerView: 5.5, spaceBetween: 16 },
                    1024: { slidesPerView: 8, spaceBetween: 50 },
                }}
                className="[&_.swiper-slide]:w-[120px] ltr:[&_.swiper-slide]:mr-[50px] rtl:[&_.swiper-slide]:ml-[50px]"
            >
                {data?.map((s, idx) => {
                    return (
                        <SwiperSlide
                            key={s?.id ?? idx}
                            className="my-2 !flex aspect-square !h-auto items-center overflow-hidden rounded-full border-2 border-white bg-grayscale-100 ring-2 ring-grayscale-100"
                        >
                            <article className="flex h-full w-full items-center justify-center">
                                <Link
                                    //@ts-ignore
                                    href={`/brand/${s.slug}`}
                                    aria-label={s?.title || `Slide ${idx + 1}`}
                                    className="cursor-pointer"
                                >
                                    <figure className="m-0">
                                        <Image
                                            loading={idx < 4 ? 'eager' : 'lazy'}
                                            width={200}
                                            height={200}
                                            w_={200}
                                            h_={200}
                                            sizes="(min-width: 1024px) 120px, (min-width: 768px) 18vw, 22vw"
                                            src={s?.logo?.link}
                                            alt={s?.title || `slide-${idx + 1}`}
                                            priority={idx < 4}
                                        />
                                        <figcaption className="sr-only">
                                            {s?.title || s?.name}
                                        </figcaption>
                                    </figure>
                                </Link>
                            </article>
                        </SwiperSlide>
                    )
                })}
            </CarouselProducts>
        </section>
    )
}
