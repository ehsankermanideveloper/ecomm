import React from 'react'
import { cn } from '@/lib/utils'

import ProductItemSkeleton from '../loading/ProductItemSkeleton'

const SkeletonProductList = ({
    className,
    numberOfItems = 9,
}: {
    className?: string
    numberOfItems?: number
}) => {
    return (
        <div className={cn('', className)}>
            {/* <div className="hidden w-full flex-row justify-between p-5 lg:flex lg:p-10">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
            </div> */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
                {[...Array(numberOfItems)].map((_, index) => (
                    <ProductItemSkeleton className="col-span-1" key={index} />
                ))}
            </div>
        </div>
    )
}

export default SkeletonProductList
