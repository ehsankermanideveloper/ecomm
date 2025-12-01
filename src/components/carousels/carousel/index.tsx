'use client'
import { Children } from '@/_types'
import ShowStaticBanner from '@/components/homePageWidgets/ShowStaticBanner'
import useDir from '@/hooks/useDir'
import { Locale } from '@/i18n/routing'
import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import { ReactNode } from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper } from 'swiper/react'
import type { SwiperOptions, Swiper as SwiperType } from 'swiper/types'
import CarouselNavigationButton from './NavigationButton'
import Title from './Title'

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
    banner?: BannerData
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
        banner,
    } = props

    return (
        <div className={cn('relative space-y-4', className)}>
            {title && <Title {...{ title, url, subTitle, icon }} />}

            <div
                className={cn(
                    'w-full',
                    banner ? 'lg:grid lg:grid-cols-2 lg:gap-6' : ''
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
                {banner && (
                    <ShowStaticBanner
                        href={banner?.data?.href}
                        img={banner?.data?.img?.desktop?.file?.link}
                        imgMobile={banner?.data?.img?.mobile?.file?.link}
                    />
                )}
            </div>
        </div>
    )
}
