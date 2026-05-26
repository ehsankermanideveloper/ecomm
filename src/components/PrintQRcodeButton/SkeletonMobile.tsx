'use client'
import { Skeleton } from '@/components/ui/skeleton'

export default function SkeletonMobile() {
    return (
        <div className="relative flex h-full w-full flex-col gap-4">
            <div className="flex h-[50px] w-full items-center justify-start px-4 text-grayscale-950 shadow">
                <Skeleton className="size-6 shrink-0 rounded" />
            </div>

            <div className="flex flex-1 flex-col gap-4 px-4">
                <Skeleton className="h-40 w-full animate-pulse rounded-xl" />
            </div>

            <div className="sticky bottom-0 w-full bg-white p-4 shadow-[0_0_15px_-3px_#0000001a]">
                <Skeleton className="h-10 w-full animate-pulse rounded-md" />
            </div>
        </div>
    )
}
