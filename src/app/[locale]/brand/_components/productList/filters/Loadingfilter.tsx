import { Skeleton } from '@/components/ui/skeleton'
import React from 'react'

export default function LoadingFilter() {
    return (
        <div className="space-y-6 w-full">
            {/* بخش قیمت */}
            <div className="space-y-4">
                <Skeleton className="h-5 w-16" /> {/* عنوان قیمت */}
                <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-24" /> {/* ورودی کمینه */}
                    <Skeleton className="h-10 w-24" /> {/* ورودی بیشینه */}
                </div>
                {/* اسلایدر */}
                <Skeleton className="h-3 w-full rounded-full" />
                <div className="flex justify-between">
                    <Skeleton className="h-4 w-12" /> {/* مقدار کمینه */}
                    <Skeleton className="h-4 w-12" /> {/* مقدار بیشینه */}
                </div>
            </div>

            {/* بخش برند */}
            <div className="space-y-4">
                <Skeleton className="h-5 w-12" /> {/* عنوان برند */}
                <Skeleton className="h-10 w-full" /> {/* فیلد برند */}
            </div>
        </div>
    )
}
