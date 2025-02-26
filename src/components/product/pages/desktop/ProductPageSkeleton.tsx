import ContainerPrimary from '@/components/containers/primary'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import type { FC } from 'react'

interface ProductPageSkeletonProps {
    className?: string
}

const ProductPageSkeleton: FC<ProductPageSkeletonProps> = ({ className }) => {
    return (
        <ContainerPrimary
            className={cn(
                'relative grid h-full grid-cols-12 gap-x-10 gap-y-5 overflow-hidden p-5 lg:gap-x-20 lg:gap-y-10 lg:p-20',
                className
            )}
        >
            <div className="col-span-12 grid grid-cols-12 gap-5 lg:hidden">
                <Skeleton className="col-span-12 h-10" />
                <Skeleton className="col-span-12 h-96" />
                <Skeleton className="col-span-8 h-10" />
                <Skeleton className="col-span-10 h-10" />
                <Skeleton className="col-span-6 h-10" />
                <Skeleton className="col-span-12 h-10" />
            </div>

            <div className="col-span-6 hidden h-96 grid-cols-6 gap-5 lg:grid">
                <div className="col-span-2 flex flex-col justify-start gap-5">
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                </div>
                <Skeleton className="col-span-4 h-full" />
            </div>

            <div className="col-span-6 hidden h-96 flex-col justify-start gap-5 lg:flex">
                <Skeleton className="h-10" />
                <Skeleton className="h-full" />
            </div>
            <Skeleton className="col-span-8 h-10" />
            <Skeleton className="col-span-10 h-10" />
            <Skeleton className="col-span-6 h-10" />
            <Skeleton className="col-span-12 h-10" />
        </ContainerPrimary>
    )
}
export default ProductPageSkeleton
