'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { Link } from '@/navigation'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Navigation,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from '../NavigationButton'

type SlideItem = BannerData

type HeroCarouselProps = {
    slides: SlideItem[]
    autoplay?: boolean | { delay: number; pauseOnMouseEnter?: boolean }
    loop?: boolean
    effect?: 'slide' | 'fade'
    showNav?: boolean
    showPagination?: boolean
    className?: string
    breakpoints?: Record<number, { slidesPerView: number }>
}

export default function HeroCarousel({
    slides = [],
    autoplay = { delay: 5000, pauseOnMouseEnter: true },
    loop = true,
    effect = 'slide',
    showPagination = true,
    className = '',
    breakpoints,
    showNav,
}: HeroCarouselProps) {
    const { isDesktop } = useResponsive()
    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade, Navigation],
        loop,
        speed: 700,
        effect,
        keyboard: { enabled: true },
        a11y: { enabled: true },
        pagination: { clickable: !!showPagination },
        autoplay: autoplay
            ? {
                  delay: 5000,
                  pauseOnMouseEnter: true,
                  ...(typeof autoplay === 'object' ? autoplay : {}),
              }
            : false,
        breakpoints: breakpoints || {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 1 },
            1024: { slidesPerView: 1 },
        },
    }

    const generateId = (base: string) => base.toLowerCase().split(' ').join('-')
    const name = generateId('carousel-hero')
    const nextID = `${name}-nextId`
    const prevID = `${name}-prevId`

    return (
        <ContainerPrimary>
            <div className={`hero-carousel ${className}`}>
                <style jsx>{`
                    .hero-carousel {
                        position: relative;
                        width: 100%;
                        display: block;
                        /* reserve space immediately (mobile default) */
                        aspect-ratio: 360 / 180;
                    }
                    @media (min-width: 1024px) {
                        .hero-carousel {
                            aspect-ratio: 1312 / 350;
                        }
                    }

                    /* make swiper fill the reserved box */
                    .hero-carousel .swiper,
                    .hero-carousel .swiper-wrapper,
                    .hero-carousel .swiper-slide {
                        height: 100%;
                    }
                    .hero-carousel .swiper {
                        border-radius: 16px;
                        overflow: hidden;
                    }

                    .hero-carousel .swiper-slide {
                        position: relative;
                    }
                    .hero-carousel .swiper-slide-content {
                        position: relative;
                        height: 100%;
                        width: 100%;
                        margin: 0;
                    }
                    .hero-carousel .slide-link {
                        display: block;
                        height: 100%;
                        width: 100%;
                    }

                    /* Image always covers, no layout changes */
                    .hero-carousel .slide-img {
                        object-fit: cover;
                    }

                    .hero-carousel .overlay-gradient {
                        position: absolute;
                        inset: 0;
                        pointer-events: none;
                    }

                    .hero-carousel .swiper-button-prev,
                    .hero-carousel .swiper-button-next {
                        color: #4b5563;
                        background: rgba(255, 255, 255, 0.85);
                        width: 40px;
                        height: 40px;
                        border-radius: 9999px;
                        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
                    }
                    .hero-carousel .swiper-button-prev:after,
                    .hero-carousel .swiper-button-next:after {
                        font-size: 16px;
                    }

                    .hero-carousel .swiper-pagination-bullet {
                        background: #9ca3af;
                        opacity: 1;
                        width: 8px;
                        height: 8px;
                        transition-duration: 200ms;
                    }
                    .hero-carousel .swiper-pagination-bullet-active {
                        background: #f59e0b;
                        width: 32px;
                        border-radius: 4px;
                    }
                    .hero-carousel .swiper-pagination {
                        bottom: 10px !important;
                    }
                `}</style>

                <Swiper
                    navigation={{ nextEl: `#${nextID}`, prevEl: `#${prevID}` }}
                    {...swiperProps}
                >
                    {showNav && (
                        <CarouselNavigationButton {...{ nextID, prevID }} />
                    )}

                    {slides?.map((s, idx) => {
                        const desktopSrc = s?.data?.img?.desktop?.file?.link
                        const mobileSrc = s?.data?.img?.mobile?.file?.link
                        const caption =
                            s?.data?.img?.desktop?.caption ||
                            s?.data?.img?.mobile?.caption ||
                            ''
                        const link = s?.data?.href?.split('?')
                        const href = link?.[0]
                        const query = link?.[1]

                        const content = (
                            <figure className="swiper-slide-content">
                                <picture>
                                    <source
                                        media="(min-width: 1024px)"
                                        srcSet={desktopSrc}
                                    />

                                    <Image
                                        loading={idx === 0 ? 'eager' : 'lazy'}
                                        className="slide-img"
                                        src={mobileSrc}
                                        alt={caption || `slide-${idx + 1}`}
                                        fill
                                        sizes="(min-width: 1024px) 1312px, 100vw"
                                        priority={idx === 0}
                                        fetchPriority={
                                            idx === 0 ? 'high' : undefined
                                        }
                                        w_={1920}
                                        h_={512}
                                    />
                                </picture>
                                <div className="overlay-gradient" />
                                <figcaption className="sr-only">
                                    {caption || `Slide ${idx + 1}`}
                                </figcaption>
                            </figure>
                        )

                        return (
                            <SwiperSlide key={s.id ?? idx}>
                                {s?.data?.href ? (
                                    <Link
                                        href={{
                                            // @ts-ignore
                                            pathname: href,
                                            query: query,
                                        }}
                                        aria-label={`Slide ${idx + 1}`}
                                        className="slide-link"
                                    >
                                        {content}
                                    </Link>
                                ) : (
                                    content
                                )}
                            </SwiperSlide>
                        )
                    })}
                </Swiper>
            </div>
        </ContainerPrimary>
    )
}
