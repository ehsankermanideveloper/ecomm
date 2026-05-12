'use client'
import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from '@/components/image'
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
    return (
        <ContainerPrimary>
            {title && <Title title={title} subTitle={subTitle} />}
            <div className="grid grid-cols-4 items-start justify-between md:gap-6">
                {data?.map((item) => (
                    <div
                        key={item?.id}
                        className="col-span-1 flex flex-col items-center gap-2 rounded-xl lg:h-20 lg:flex-row lg:bg-[linear-gradient(90deg,#EEF4FF_0%,#FFFFFF_100%)] lg:p-3"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-0 border-primary-50 bg-primary-100">
                            <Image
                                loading="lazy"
                                width={56}
                                height={56}
                                unoptimized
                                w_={112}
                                h_={112}
                                sizes="56px"
                                src={item?.data?.img?.desktop?.file?.link}
                                alt={
                                    (item.data?.img?.desktop
                                        ?.caption as string) || ''
                                }
                            />
                        </div>
                        <span className="text-center text-xs font-semibold text-grayscale-900 lg:text-base">
                            {item.data?.img?.desktop?.caption}
                        </span>
                    </div>
                ))}
            </div>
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
