'use client'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import React from 'react'
import ContainerPrimary from '../containers/primary'
import Title from './Title'
import useResponsive from '@/lib/useResponsive'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type SlideItem = {
    id?: string | number
    img: string
    alt?: string
    href?: string
    caption?: {
        title?: string
        subtitle?: string
        ctaLabel?: string
        ctaHref?: string
    }
}

type CategoriesPromotionalStaticBannerProps = {
    data: SlideItem[]
    className?: string
    title?: string
}

export default function CategoriesPromotionalStaticBanner({
    data,
    title,
    className,
}: CategoriesPromotionalStaticBannerProps) {
    const { isDesktop,isMobile,isTablet } = useResponsive()
    if (isDesktop)
        return (
            <ContainerPrimary
                className={cn('grid grid-cols-12 gap-5', className)}
            >
                {title && <Title title={title} />}
                {data?.map((image, index) => (
                    <Image
                        className="col-span-12 rounded-2xl lg:col-span-6"
                        width={1000}
                        height={500}
                        key={image?.id}
                        alt={
                            image?.alt ||
                            `Categories Promotional Banner ${index}`
                        }
                        src={image?.img}
                    />
                ))}
            </ContainerPrimary>
        )
    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        loop: false,
        speed: 700,
        effect: 'slide',
        keyboard: { enabled: true },
        a11y: { enabled: true },
        autoplay: false,
        breakpoints: {
            0: { slidesPerView: 1 },
            500: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 3 },
        },
    }

    return (
        <ContainerPrimary>
            {title && <Title title={title} className='-mb-6 mt-8' />}
            <div
                className={`hero-carousel ${className}`}
            //    style={{ aspectRatio: isDesktop ? '24/5':isTablet?'15/5' : '10/5' }}
            >
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'bullets',
                    }}
                >
                    {data?.map((s, idx) => {
                        const image = (
                            <img
                                className="mx-auto my-auto flex h-full"
                                src={s.img}
                                alt={s?.alt || `slide-${idx + 1}`}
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
                                            s.alt || `Slide ${idx + 1}`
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
