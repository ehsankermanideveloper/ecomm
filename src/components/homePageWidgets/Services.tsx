'use client'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import Image from 'next/image'
import Title from '../carousels/carousel/Title'
import ContainerPrimary from '../containers/primary'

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
    const { isDesktop } = useResponsive()

    const gridTemplateColumns = isDesktop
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
                            width={isDesktop ? 72 : 60}
                            height={isDesktop ? 72 : 60}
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
