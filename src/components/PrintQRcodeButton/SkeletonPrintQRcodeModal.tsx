'use client'
import { SkeletonCard } from '@/components/loading/skeleton'
import { Skeleton } from '@/components/ui/skeleton'

export default function SkeletonPrintQRcodeModal() {
    return (
        <div className="relative flex w-full flex-col items-start">
            <div className="mb-6 flex w-full flex-col">
                <SkeletonCard className="mb-4 h-12 w-12 rounded-full" />
                <div className="w-full space-y-2 text-start">
                    <Skeleton className="h-6 w-52" />
                    <Skeleton className="h-4 w-full max-w-md" />
                    <Skeleton className="h-4 w-[85%] max-w-sm" />
                </div>
            </div>

            <div className="mx-auto mb-6 flex justify-center rounded-xl border border-slate-200 p-4">
                <Skeleton className="size-40 rounded-lg" />
            </div>

            <div className="mb-4 flex w-full items-start gap-2">
                <Skeleton className="size-6 shrink-0 rounded" />
                <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-40" />
                </div>
            </div>

            <div className="mb-4 flex w-full items-start gap-2">
                <Skeleton className="size-6 shrink-0 rounded" />
                <div className="flex flex-1 flex-col gap-2">
                    <Skeleton className="h-4 w-36" />
                    <Skeleton className="h-6 w-full max-w-xs" />
                </div>
            </div>

            <div className="mt-3 flex w-full justify-end gap-3">
                <Skeleton className="h-10 w-24 rounded-md" />
                <Skeleton className="h-10 w-24 rounded-md" />
            </div>
        </div>
    )
}
