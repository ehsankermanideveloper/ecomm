'use  client'
import ContainerPrimary from '@/components/containers/primary'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import Carousel from '../carousel'
import { SwiperSlide } from 'swiper/react'

type Props = {
    className?: string
    skeletonCount?: number
}

export default function CarouselLoading({
    className,
    skeletonCount = 4,
}: Props) {
    return (
        <ContainerPrimary>
            <Carousel
                nextID=""
                prevID=""
                className={cn('items-stretch', className)}
            >
                {Array.from({ length: skeletonCount }).map((_, i) => (
                    <SwiperSlide key={`card-loading-${i}`}>
                        <div className={cn('relative h-full p-2', className)}>
                            <Skeleton className="relative aspect-square flex-1 rounded-2xl" />

                            <div className="flex flex-col gap-2.5 py-4">
                                <Skeleton className="mb-auto" />

                                <Skeleton className="mt-auto h-6" />

                                <div className="flex items-center gap-5">
                                    <Skeleton className="h-4 w-20" />
                                    <Skeleton className="h-4 w-10" />
                                    <Skeleton className="ms-auto h-4 w-10" />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Carousel>
        </ContainerPrimary>
    )
}
