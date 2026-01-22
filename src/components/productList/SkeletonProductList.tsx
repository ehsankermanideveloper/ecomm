import React from 'react'
import { SkeletonCard } from '../loading/skeleton'
import { cn } from '@/lib/utils'
import { Skeleton } from '../ui/skeleton'
import ProductItemSkeleton from '../loading/ProductItemSkeleton'

const SkeletonProductList = ({ className }: { className?: string }) => {
    return (
        <div className={cn('', className)}>
            {/* <div className="hidden w-full flex-row justify-between p-5 lg:flex lg:p-10">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
            </div> */}
            <div className="grid grid-cols-1 gap-4  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
                {[...Array(10)].map((_, index) => (
                    <ProductItemSkeleton className="col-span-1" key={index} />
                ))}
            </div>
        </div>
    )
}

export default SkeletonProductList
