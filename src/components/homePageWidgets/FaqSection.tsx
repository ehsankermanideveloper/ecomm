'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type SlideItem = BannerData

type FaqSectionProps = {
    slides: SlideItem[]
    autoplay?: boolean | { delay: number; pauseOnMouseEnter?: boolean }
    loop?: boolean
    effect?: 'slide' | 'fade'
    showNav?: boolean
    className?: string
    breakpoints?: Record<number, { slidesPerView: number }>
}

export default function FaqSection({
    slides = [],
    autoplay = false,
    loop = false,
    effect = 'slide',
    className = '',
    breakpoints,
}: FaqSectionProps) {
    const { isDesktop, isTablet, isMobile } = useResponsive()

    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        loop,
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
        <ContainerPrimary>
            <div
                className={`hero-carousel ${className}`}
                style={{ height: '100px' }}
            >
                <Swiper
                    {...swiperProps}
                    pagination={{
                        type: 'progressbar',
                    }}
                >
                    {slides.map((s, idx) => {
                        const image = (
                            <img
                                className="mx-auto my-auto flex h-full rounded-2xl"
                                src={s.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                                width={200}
                                height={100}
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center"
                                style={{ display: 'flex' }}
                            >
                                {s?.data?.href ? (
                                    <a
                                        className=""
                                        href={s?.data?.href}
                                        aria-label={`Slide ${idx + 1}`}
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
