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
import Image, { ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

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
    isBanner?: boolean
    src?: string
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
        isBanner,
        src = '',
    } = props

    return (
        <div className={cn('relative space-y-4', className)}>
            {title && <Title {...{ title, url, subTitle, icon }} />}

            <div
                className={cn(
                    'w-full',
                    isBanner ? 'lg:grid lg:grid-cols-2 lg:gap-6' : ''
                )}
            >
                <div className="relative">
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
                    >
                        {props.children}
                    </Swiper>
                    {/* navigation buttons */}
                    <CarouselNavigationButton {...{ nextID, prevID }} />
                </div>
                {isBanner && (
                    <Image
                        src={src}
                        alt=""
                        width={644}
                        height={447}
                        className="overflow-hidden rounded-[20px] max-md:hidden"
                    />
                )}
            </div>
        </div>
    )
}
