'use client'
import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'
import Title from '../carousels/carousel/Title'
import ContainerPrimary from '../containers/primary'
import { Skeleton } from '../ui/skeleton'
import useResponsive from '@/lib/useResponsive'
import {
    A11y,
    Autoplay,
    EffectFade,
    Keyboard,
    Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

type ServicesWidgetProps = {
    data: BannerData[]
    className?: string
    title?: string
    subTitle?: string
}

export default function ServicesWidget({
    data,
    className,
    title,
    subTitle,
}: ServicesWidgetProps) {
    const breakpoints = {
        320: { slidesPerView: 1.5, spaceBetween: 20 },
        420: { slidesPerView: 2, spaceBetween: 20 },
        500: { slidesPerView: 2.5, spaceBetween: 20 },
        768: { slidesPerView: 4, spaceBetween: 20 },
    }

    const swiperProps = {
        modules: [Pagination, Autoplay, Keyboard, A11y, EffectFade],
        speed: 700,
        keyboard: { enabled: true },
        a11y: { enabled: true },
        breakpoints,
    }
    return (
        <ContainerPrimary>
            {title && <Title title={title} subTitle={subTitle} />}
            <Swiper
                {...swiperProps}
                className="[&_.swiper-slide]:w-[246.4px] ltr:[&_.swiper-slide]:mr-5 rtl:[&_.swiper-slide]:ml-5"
            >
                {data?.map((item) => (
                    <SwiperSlide key={item?.id} className="!h-auto">
                        <div className="flex flex-col items-center gap-2 rounded-xl lg:h-20 lg:flex-row lg:bg-[linear-gradient(90deg,#EEF4FF_0%,#FFFFFF_100%)] lg:p-3">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full border-0 border-primary-50 bg-primary-100">
                                <Image
                                    width={56}
                                    height={56}
                                    src={item?.data?.img?.desktop?.file?.link}
                                    alt={
                                        item.data?.img?.desktop
                                            ?.caption as string
                                    }
                                    unoptimized
                                />
                            </div>
                            <span className="text-sm font-semibold text-grayscale-900 lg:text-base">
                                {item.data?.img?.desktop?.caption}
                            </span>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </ContainerPrimary>
    )
}

export function ServicesWidgetSkeleton({
    itemsCount = 4,
    className,
    title,
    subTitle,
}: {
    itemsCount?: number
    className?: string
    title?: string
    subTitle?: string
}) {
    const { isDesktop } = useResponsive()

    const gridTemplateColumns = isDesktop
        ? `repeat(${itemsCount}, minmax(0, 1fr))`
        : 'repeat(2, minmax(0, 1fr))'
    const width = isDesktop ? 72 : 60
    const height = isDesktop ? 72 : 60
    return (
        <ContainerPrimary>
            {title && (
                <div className="space-y-2">
                    {/* title */}
                    <Skeleton className="h-5 w-40" />
                    {/* subtitle */}
                    {subTitle && <Skeleton className="h-4 w-64" />}
                </div>
            )}

            <div
                className={cn('grid gap-6 max-lg:mt-4', className)}
                style={{ gridTemplateColumns }}
            >
                {Array.from({ length: itemsCount }).map((_, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-3">
                        {/* icon */}
                        <Skeleton
                            style={{ width, height }}
                            className={'rounded-full'}
                        />
                        {/* caption */}
                        <Skeleton className="h-4 w-20 lg:h-5 lg:w-24" />
                    </div>
                ))}
            </div>
        </ContainerPrimary>
    )
}
