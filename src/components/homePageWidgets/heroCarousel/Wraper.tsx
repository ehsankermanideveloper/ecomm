'use client'
import ContainerPrimary from '@/components/containers/primary'
import { Link } from '@/navigation'
import { BannerData } from '@/queries/widgets/getWidgetsData'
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
import { SlideContent } from './SlidContent'
import { ReactNode } from 'react'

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
    children: ReactNode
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
    children,
}: HeroCarouselProps) {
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
        <Swiper
            navigation={{ nextEl: `#${nextID}`, prevEl: `#${prevID}` }}
            {...swiperProps}
        >
            {showNav && <CarouselNavigationButton {...{ nextID, prevID }} />}

            {children}
        </Swiper>
    )
}
