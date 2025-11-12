'use client'
import ContainerPrimary from '@/components/containers/primary'
import { Link } from '@/navigation'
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
            0: { slidesPerView: 1.5, spaceBetween: 20 },
            420: { slidesPerView: 2, spaceBetween: 20 },
            500: { slidesPerView: 2.5, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 20 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
        },
    }

    return (
        <ContainerPrimary>
            <div className={`hero-carousel ${className}`}>
                <Swiper
                    {...swiperProps}
                    // pagination={{
                    //     type: 'progressbar',
                    // }}
                    className="!h-[72px] !rounded-none"
                >
                    {slides.map((s, idx) => {
                        const [pathname, query] = (s?.data?.href ?? '').split(
                            '?'
                        )
                        const image = (
                            <Image
                                className="flex h-full w-full"
                                src={s.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                                width={200}
                                height={100}
                                unoptimized
                            />
                        )

                        return (
                            <SwiperSlide
                                key={s.id ?? idx}
                                className="flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl"
                                style={{ display: 'flex' }}
                            >
                                {s?.data?.href ? (
                                    <Link
                                        className="w-full"
                                        href={{
                                            // @ts-expect-error
                                            pathname: '/' + pathname,
                                            query,
                                        }}
                                        aria-label={`Slide ${idx + 1}`}
                                    >
                                        {image}
                                    </Link>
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
