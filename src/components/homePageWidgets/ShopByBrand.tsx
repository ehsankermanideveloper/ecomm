'use client'
import { cn } from '@/lib/utils'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import ContainerPrimary from '../containers/primary'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import useResponsive from '@/lib/useResponsive'
import Image from 'next/image'
import Title from './Title'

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
    const { isDesktop, isTablet } = useResponsive()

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
            0: { slidesPerView: 2 },
            500: { slidesPerView: 2.5 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
        },
    }

    return (
        <ContainerPrimary className={cn('', className)}>
            {title && <Title title={title} />}
            <div
                className={`hero-carousel ${className}`}
                style={{
                    aspectRatio: isDesktop
                        ? '30/5'
                        : isTablet
                          ? '20/5'
                          : '10/5 ',
                }}
            >
                <Swiper
                    {...swiperProps}
                    // pagination={{
                    //     type: 'progressbar',
                    // }}
                >
                    {data?.map((s, idx) => {
                        const image = (
                            <Image
                                width={200}
                                height={200}
                                className="mx-auto my-auto flex h-40 w-40 overflow-hidden rounded-full border border-primary-600"
                                src={s?.logo?.link}
                                alt={s?.title || `slide-${idx + 1}`}
                                loading="lazy"
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                                style={{ display: 'flex' }}
                            >
                                {s.href ? (
                                    <a
                                        className=""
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
