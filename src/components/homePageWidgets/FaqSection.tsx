'use client'
import ContainerPrimary from '@/components/containers/primary'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import CarouselNavigationButton from './NavigationButton'

const faqWidgetData: SlideItem[] = [
    {
        img: '',
        buttonTitle: 'تضمین اصالت',
    },
]

type SlideItem = {
    id?: string | number
    img: string
    title?: string
    buttonTitle?: string
    href?: string
}

type FaqSectionProps = {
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

export default function FaqSection({
    slides = [],
    aspectRatio = '24/5',
    autoplay = { delay: 5000, pauseOnMouseEnter: true },
    loop = true,
    effect = 'slide',

    showPagination = true,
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
        pagination: showPagination ? { clickable: true } : false,
        autoplay: autoplay
            ? {
                  delay: 5000,
                  pauseOnMouseEnter: true,
                  ...(typeof autoplay === 'object' ? autoplay : {}),
              }
            : false,
        breakpoints: breakpoints || {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
        },
    }

    const generateId = (base: string) =>
        base.toLocaleLowerCase().split(' ').join('-')

    const name = generateId('carousel')
    const nextID = `${name}-nextId`
    const prevID = `${name}-prevId`

    return (
        <ContainerPrimary>
            <div
                className={`hero-carousel ${className}`}
                style={{ aspectRatio }}
            >
                <style>{`
        .hero-carousel { position: relative; width: 100%; display: block; }
        .hero-carousel .swiper { height: 100%; border-radius: 16px; overflow: hidden; }
        .hero-carousel .swiper-slide { position: relative; }
        
        .hero-carousel .overlay-gradient { position:absolute; inset:0; background: linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.05) 70%, rgba(0,0,0,0) 100%); pointer-events:none; }
        .hero-carousel .caption { position: absolute; left: 4%; bottom: 10%; color: #fff; max-width: 680px; }
        .hero-carousel .caption h2 { font-size: clamp(22px, 3.4vw, 42px); margin: 0 0 8px; font-weight: 800; }
        .hero-carousel .caption p { font-size: clamp(14px, 1.6vw, 18px); opacity: .9; margin: 0 0 16px; }
        .hero-carousel .caption .cta { display:inline-flex; padding:.75rem 1rem; border-radius:9999px; background:#1F38C8; color:#fff; font-weight:700; text-decoration:none; }
        .hero-carousel .swiper-button-prev, .hero-carousel .swiper-button-next { color: #4b5563; background: rgba(255,255,255,.85); width: 40px; height: 40px; border-radius:9999px; box-shadow: 0 2px 10px rgba(0,0,0,.15);  }
        .hero-carousel .swiper-button-prev:after, .hero-carousel .swiper-button-next:after { font-size: 16px; }
        .hero-carousel .swiper-pagination-bullet { background: #9CA3AF; opacity: 1; width: 8px; height: 8px; }
        .hero-carousel .swiper-pagination-bullet-active { background: #F59E0B; }
        .hero-carousel .swiper-pagination { bottom: 18px !important; }
      `}</style>

                <Swiper {...swiperProps}>
                    {slides.map((s, idx) => {
                        const image = (
                            <img
                                className="slide-img swiper-lazy w-12 h-12"
                                src={s.img}
                                alt={s?.title || `slide-${idx + 1}`}
                                loading="lazy"
                            />
                        )

                        const content = (
                            <div className="swiper-slide-content">{image}</div>
                        )

                        return (
                            <SwiperSlide key={s.id ?? idx} className='w-12 h-12'>
                                {s.href ? (
                                    <a
                                        href={s.href}
                                        aria-label={
                                            s.title || `Slide ${idx + 1}`
                                        }
                                    >
                                        {content}
                                    </a>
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
