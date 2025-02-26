import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function SkeletonCard({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                'm-auto flex flex-col items-center justify-center space-y-3',
                className
            )}
        >
            <Skeleton className="h-[7.8125rem] w-full rounded-xl lg:w-[15.625rem]" />
            <div className="space-y-2">
                <Skeleton className="h-10 w-96 lg:h-4 lg:w-[15.625rem]" />
                <Skeleton className="h-10 w-96 lg:h-4 lg:w-[12.5rem]" />
            </div>
        </div>
    )
}
