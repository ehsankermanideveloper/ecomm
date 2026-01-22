'use client'

import * as React from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

type Props = {
  className?: string
  direction?: 'horizontal' | 'vertical'
}

export default function ProductItemSkeleton({
  className,
  direction = 'horizontal',
}: Props) {
  const isHorizontal = direction === 'horizontal'

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-md border border-grayscale-300',
        isHorizontal
          ? 'flex flex-col justify-between gap-2'
          : 'grid grid-cols-12 gap-4',
        className
      )}
      aria-busy="true"
      aria-label="Loading product"
    >
      {/* Image block */}
      <div
        className={cn(
          'relative rounded-md bg-white p-2 md:p-5',
          isHorizontal ? 'w-full rounded-b-none' : 'col-span-6 rounded-e-none'
        )}
      >
        <Skeleton className="aspect-square w-full rounded-md" />

        {/* Favorite button placeholder */}
        <Skeleton className="absolute bottom-3 start-3 h-8 w-8 rounded-full" />

        {/* Color bullets placeholder */}
        <div className="absolute bottom-3 end-3 flex items-center gap-1">
          <Skeleton className="h-2.5 w-2.5 rounded-full" />
          <Skeleton className="h-2.5 w-2.5 rounded-full" />
          <Skeleton className="h-2.5 w-2.5 rounded-full" />
        </div>
      </div>

      {/* Content block */}
      <div
        className={cn(
          'flex flex-col justify-around gap-2 p-3',
          isHorizontal ? 'w-full' : 'col-span-6'
        )}
      >
        <div className="flex flex-col justify-start gap-2">
          {/* productName */}
          <Skeleton className="h-5 w-3/4" />
          {/* title */}
          <Skeleton className="h-4 w-5/6" />

          {/* Rate */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-10" />
          </div>

          {/* Price */}
          <Skeleton className="h-7 w-32" />
        </div>
      </div>
    </div>
  )
}
