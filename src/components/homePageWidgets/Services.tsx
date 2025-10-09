import { BannerData } from '@/queries/widgets/getWidgetsData'
import React from 'react'
import Title from './Title'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import Divider from '../divider'
import ContainerPrimary from '../containers/primary'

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
    return (
        <ContainerPrimary className='my-10'>
            {title && <Title title={title} />}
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
                                className="absolute start-0 bg-grayscale-300"
                            />
                        )}
                        <img
                            width={150}
                            height={150}
                            src={item?.data?.img?.desktop?.file?.link}
                            alt={item.data?.img?.desktop?.caption ?? item?.id}
                        />
                        <span className="">
                            {item.data?.img?.desktop?.caption}
                        </span>
                    </section>
                ))}
            </div>
        </ContainerPrimary>
    )
}
