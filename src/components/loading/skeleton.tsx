import { Skeleton } from '@/components/ui/skeleton'

export function SkeletonCard() {
    return (
        <div className="flex flex-col space-y-3">
            <Skeleton className="h-[7.8125rem] w-[15.625rem] rounded-xl" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-[15.625rem]" />
                <Skeleton className="h-4 w-[12.5rem]" />
            </div>
        </div>
    )
}
