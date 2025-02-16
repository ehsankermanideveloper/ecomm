'use client'

import { Children } from '@/_types'
import React from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper } from 'swiper/react'
import type { SwiperOptions, Swiper as SwiperType } from 'swiper/types'
import Title from './Title'
import CarouselNavigationButton from './NavigationButton'
import useDir from '@/hooks/useDir'
import useLocale from '@/hooks/useLocale'

type Props = Children & {
    title?: string
    subTitle?: string
    url?: string
    nextID: string
    prevID: string
    responsive?: NonNullable<SwiperOptions['breakpoints']>
    onSlideChange?: (e: SwiperType) => void
    className?: string
}

export default function Carousel(props: Props) {
    const { title, subTitle, url, nextID, prevID, responsive, onSlideChange } =
        props
    const { locale } = useLocale()

    return (
        <div className="relative">
            {title && <Title {...{ title, url, subTitle }} />}

            <Swiper
                modules={[Navigation, Autoplay]}
                breakpoints={responsive}
                navigation={{
                    nextEl: `#${nextID}`,
                    prevEl: `#${prevID}`,
                }}
                loop={true}
                // autoplay={{
                //     delay: 2500,
                //     disableOnInteraction: false,
                // }}
                onSlideChange={onSlideChange}
                dir={locale?.direction}
            >
                {props.children}
            </Swiper>

            {/* navigation buttons */}
            <CarouselNavigationButton {...{ nextID, prevID }} />
        </div>
    )
}
