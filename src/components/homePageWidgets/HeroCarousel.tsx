'use client'
import ContainerPrimary from '@/components/containers/primary'
import useResponsive from '@/lib/useResponsive'
import { Link } from '@/navigation'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Navigation,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from './NavigationButton'

type SlideItem = BannerData

type HeroCarouselProps = {
    slides: SlideItem[]
    aspectRatio?: string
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
        pagination: {
            clickable: showPagination ? true : false,
        },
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

    const generateId = (base: string) =>
        base.toLocaleLowerCase().split(' ').join('-')

    const name = generateId('carousel-hero')
    const nextID = `${name}-nextId`
    const prevID = `${name}-prevId`

    return (
        <ContainerPrimary>
            <div
                className={`hero-carousel ${className}`}
                style={{ aspectRatio: isDesktop ? '1312/350' : '360/180' }}
            >
                <style>{`
        .hero-carousel { position: relative; width: 100%; display: block; }
        .hero-carousel .swiper { height: 100%; border-radius: 16px; overflow: hidden; }
        .hero-carousel .swiper-slide { position: relative; }
        .hero-carousel .slide-img { width: 100%; height: 100%; display: block; }
        .hero-carousel .overlay-gradient { position:absolute; inset:0;  pointer-events:none; }
        .hero-carousel .caption { position: absolute; left: 4%; bottom: 10%; color: #fff; max-width: 680px; }
        .hero-carousel .caption h2 { font-size: clamp(22px, 3.4vw, 42px); margin: 0 0 8px; font-weight: 800; }
        .hero-carousel .caption p { font-size: clamp(14px, 1.6vw, 18px); opacity: .9; margin: 0 0 16px; }
        .hero-carousel .caption .cta { display:inline-flex; padding:.75rem 1rem; border-radius:9999px; background:#1F38C8; color:#fff; font-weight:700; text-decoration:none; }
        .hero-carousel .swiper-button-prev, .hero-carousel .swiper-button-next { color: #4b5563; background: rgba(255,255,255,.85); width: 40px; height: 40px; border-radius:9999px; box-shadow: 0 2px 10px rgba(0,0,0,.15);  }
        .hero-carousel .swiper-button-prev:after, .hero-carousel .swiper-button-next:after { font-size: 16px; }
        .hero-carousel .swiper-pagination-bullet { background: #9CA3AF; opacity: 1; width: 8px; height: 8px;transition-duration: 200ms;}
        .hero-carousel .swiper-pagination-bullet-active { background: #F59E0B; width:32px;border-radius:4px; }
        .hero-carousel .swiper-pagination { bottom: 10px !important; }
      `}</style>

                <Swiper
                    navigation={{
                        nextEl: `#${nextID}`,
                        prevEl: `#${prevID}`,
                    }}
                    {...swiperProps}
                >
                    {showNav && (
                        <CarouselNavigationButton {...{ nextID, prevID }} />
                    )}
                    {slides?.map((s, idx) => {
                        const image = isDesktop ? (
                            <Image
                                width={1440}
                                height={400}
                                className="slide-img swiper-lazy"
                                src={s?.data?.img?.desktop?.file?.link}
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                            />
                        ) : (
                            <Image
                                width={800}
                                height={400}
                                className="slide-img swiper-lazy"
                                src={
                                    s?.data?.img?.mobile?.file?.link ??
                                    s?.data?.img?.desktop?.file?.link
                                }
                                alt={`slide-${idx + 1}`}
                                loading="lazy"
                            />
                        )

                        const content = (
                            <div className="swiper-slide-content h-full">
                                {image}
                                <div className="overlay-gradient" />
                            </div>
                        )

                        return (
                            <SwiperSlide key={s.id ?? idx}>
                                {s?.data?.href ? (
                                    <Link
                                        //@ts-ignore
                                        href={s?.data?.href}
                                        aria-label={`Slide ${idx + 1}`}
                                        className="h-full"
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
