import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function SkeletonCard({ className }: { className?: string }) {
    return (
        <div className={cn('flex flex-col space-y-3 m-auto justify-center items-center', className)}>
            <Skeleton className="h-[7.8125rem] w-[15.625rem] rounded-xl" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-[15.625rem]" />
                <Skeleton className="h-4 w-[12.5rem]" />
            </div>
        </div>
    )
}
