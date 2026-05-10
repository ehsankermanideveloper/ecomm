'use client'
import Image from '@/components/image'
import Link from 'next/link'
import { useLocale } from 'next-intl'
import { SwiperSlide } from 'swiper/react'
import { defaultLocale } from '@/config'
import CarouselProducts from '../carousels/products'

export type Brand = {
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
    const searchBase =
        locale === defaultLocale ? '/search' : `/${locale}/search`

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
                   loading="lazy"
                            width={200}
                            height={200}
                            w_={200}
                            h_={200}
                            sizes="(min-width: 1024px) 120px, (min-width: 768px) 18vw, 22vw"
                            src={s?.logo?.link}
                            alt={s?.title || `slide-${idx + 1}`}
                            priority={idx < 4}
                        />
                    )
                    const href =
                        s.href ??
                        (s.code != null && String(s.code).trim() !== ''
                            ? `${searchBase}?brands[0]=${encodeURIComponent(String(s.code))}`
                            : undefined)

                    return (
                        <SwiperSlide
                            key={s.id ?? idx}
                            className="my-2 !flex aspect-square !h-auto items-center overflow-hidden rounded-full border-2 border-white bg-grayscale-100 ring-2 ring-grayscale-100"
                        >
                            {href ? (
                                <Link
                                    href={href}
                                    aria-label={s.title || `Slide ${idx + 1}`}
                                    className="cursor-pointer"
                                >
                                    {image}
                                </Link>
                            ) : (
                                image
                            )}
                        </SwiperSlide>
                    )
                })}
            </CarouselProducts>
        </div>
    )
}
