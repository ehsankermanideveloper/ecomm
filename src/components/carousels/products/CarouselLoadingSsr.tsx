'use client'
import ContainerPrimary from '@/components/containers/primary'
import { Skeleton } from '@/components/ui/skeleton'
import useResponsive from '@/lib/useResponsive'

type Props = {
    className?: string
}

export default function CarouselLoadingSsr({ className }: Props) {
    const { isDesktop } = useResponsive()
    const skeletonCount = isDesktop ? 6 : 2
    return (
        <ContainerPrimary>
            <div
                className={`flex flex-row items-stretch justify-center gap-4 ${className}`}
            >
                {Array.from({ length: skeletonCount }).map((_, i) => (
                    <div key={i} className={`relative h-auto p-2 ${className}`}>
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
                ))}
            </div>
        </ContainerPrimary>
    )
}
