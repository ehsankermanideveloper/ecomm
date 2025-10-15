'use client'
import useResponsive from '@/lib/useResponsive'
import { cn } from '@/lib/utils'
import { BannerData } from '@/queries/widgets/getWidgetsData'
import ContainerPrimary from '../containers/primary'
import Divider from '../divider'
import Title from './Title'

type ServicesWidgetProps = {
    data: BannerData[]
    className?: string
    title?: string
}

export default function ServicesWidget({
    data,
    className,
    title,
}: ServicesWidgetProps) {
    const { isDesktop } = useResponsive()
    return (
        <ContainerPrimary className="">
            {title && <Title title={title} className='justify-center' />}
            <div className={cn('grid grid-cols-12 gap-y-4 lg:gap-0')}>
                {data?.map((item, index) => (
                    <section
                        key={item?.id}
                        className="relative col-span-6 flex flex-col items-center justify-center gap-1 lg:col-span-3 lg:flex-row lg:gap-3"
                    >
                        {index > 0 && (
                            <Divider
                                direction="vertical"
                                length="40%"
                                size="2px"
                                className={cn(
                                    'absolute start-0 bg-grayscale-300',
                                    !isDesktop && index == 2 && 'hidden'
                                )}
                            />
                        )}
                        <img
                            width={isDesktop?150:80}
                            height={isDesktop?150:80}
                            src={item?.data?.img?.desktop?.file?.link}
                            alt={item.data?.img?.desktop?.caption ?? item?.id}
                        />
                        <span className="text-base lg:text-lg">
                            {item.data?.img?.desktop?.caption}
                        </span>
                    </section>
                ))}
            </div>
        </ContainerPrimary>
    )
}
