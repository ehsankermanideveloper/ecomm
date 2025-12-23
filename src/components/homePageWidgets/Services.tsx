import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'
import Title from '../carousels/carousel/Title'
import ContainerPrimary from '../containers/primary'
import { Skeleton } from '../ui/skeleton'

type ServicesWidgetProps = {
    isMobile: boolean
    data: BannerData[]
    className?: string
    title?: string
    subTitle?: string
}

export default function ServicesWidget({
    isMobile,
    data,
    className,
    title,
    subTitle,
}: ServicesWidgetProps) {
    const gridTemplateColumns = !isMobile
        ? `repeat(${data?.length}, minmax(0, 1fr))`
        : 'repeat(2, minmax(0, 1fr))'

    return (
        <ContainerPrimary>
            {title && <Title title={title} subTitle={subTitle} />}
            <div
                className={cn('grid gap-6 max-lg:mt-4', className)}
                style={{ gridTemplateColumns }}
            >
                {data?.map((item) => (
                    <div
                        key={item?.id}
                        className="flex flex-col items-center gap-3"
                    >
                        <Image
                            width={!isMobile ? 72 : 60}
                            height={!isMobile ? 72 : 60}
                            src={item?.data?.img?.desktop?.file?.link}
                            alt={item.data?.img?.desktop?.caption as string}
                            unoptimized
                        />
                        <span className="text-sm font-semibold text-grayscale-900 lg:text-base">
                            {item.data?.img?.desktop?.caption}
                        </span>
                    </div>
                ))}
            </div>
        </ContainerPrimary>
    )
}

export function ServicesWidgetSkeleton({
    isMobile,
    itemsCount = 4,
    className,
    title,
    subTitle,
}: {
    isMobile: boolean
    itemsCount?: number
    className?: string
    title?: string
    subTitle?: string
}) {
    const gridTemplateColumns = !isMobile
        ? `repeat(${itemsCount}, minmax(0, 1fr))`
        : 'repeat(2, minmax(0, 1fr))'
    const width = !isMobile ? 72 : 60
    const height = !isMobile ? 72 : 60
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
