'use client'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import ContainerPrimary from '../containers/primary'
import Title from '../carousels/carousel/Title'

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

export default function ShopByBrand({
    data,
    className,
    effect = 'slide',
    autoplay = false,
    breakpoints,
    title,
}: ShopByBrandProps) {
    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        loop: false,
        speed: 700,
        effect,
        keyboard: { enabled: true },
        a11y: { enabled: true },
        autoplay: autoplay
            ? {
                  delay: 5000,
                  pauseOnMouseEnter: true,
                  ...(typeof autoplay === 'object' ? autoplay : {}),
              }
            : false,
        breakpoints: breakpoints || {
            0: { slidesPerView: 2.5 },
            500: { slidesPerView: 3.5 },
            768: { slidesPerView: 5.5 },
            1024: { slidesPerView: 8 },
        },
    }

    return (
        <ContainerPrimary className={cn('', className)}>
            {title && (
                <Title
                    title={title}
                    subTitle="برندهای محبوب و مجموعه‌های انحصاری فقط در چهارسوق."
                    url="#"
                />
            )}
            <div className={`hero-carousel ${className}`}>
                <Swiper {...swiperProps}>
                    {data?.map((s, idx) => {
                        const image = (
                            <Image
                                width={200}
                                height={200}
                                className="mx-auto my-auto flex h-28 w-28 overflow-hidden rounded-full border border-primary-600 shadow-[0_2px_8px_0_#00000014]"
                                src={s?.logo?.link}
                                alt={s?.title || `slide-${idx + 1}`}
                                loading="lazy"
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                            >
                                {s.href ? (
                                    <a
                                        href={s.href}
                                        aria-label={
                                            s.title || `Slide ${idx + 1}`
                                        }
                                    >
                                        {image}
                                    </a>
                                ) : (
                                    image
                                )}
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}
