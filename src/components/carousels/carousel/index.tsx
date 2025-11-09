'use client'
import { Children } from '@/_types'
import useDir from '@/hooks/useDir'
import { Locale } from '@/i18n/routing'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper } from 'swiper/react'
import type { SwiperOptions, Swiper as SwiperType } from 'swiper/types'
import CarouselNavigationButton from './NavigationButton'
import Title from './Title'
import { ReactNode } from 'react'

type Props = Children & {
    title?: ReactNode
    icon?: ReactNode
    subTitle?: string
    url?: string
    nextID: string
    prevID: string
    responsive?: NonNullable<SwiperOptions['breakpoints']>
    onSlideChange?: (e: SwiperType) => void
    className?: string
}

export default function Carousel(props: Props) {
    const dir = useDir() as Locale
    const {
        title,
        subTitle,
        url,
        nextID,
        prevID,
        responsive,
        onSlideChange,
        className,
        icon,
    } = props

    return (
        <div className="relative space-y-4">
            {title && <Title {...{ title, url, subTitle, icon }} />}

            <Swiper
                modules={[Navigation, Autoplay]}
                breakpoints={responsive}
                navigation={{
                    nextEl: `#${nextID}`,
                    prevEl: `#${prevID}`,
                }}
                loop={false}
                // autoplay={{
                //     delay: 2500,
                //     disableOnInteraction: false,
                // }}
                onSlideChange={onSlideChange}
                dir={dir}
                className={className}
            >
                {props.children}
            </Swiper>

            {/* navigation buttons */}
            <CarouselNavigationButton {...{ nextID, prevID }} />
        </div>
    )
}
