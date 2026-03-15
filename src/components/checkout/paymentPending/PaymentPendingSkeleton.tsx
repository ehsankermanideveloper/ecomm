'use client'

import ContainerPrimary from '@/components/containers/primary'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

type Props = {
    className?: string
}

export default function PaymentPendingSkeleton({ className }: Props) {
    return (
        <ContainerPrimary
            className={cn(
                'flex flex-col gap-6 max-lg:!px-0 lg:px-4 lg:py-10',
                className
            )}
        >
            <div className="grid grid-cols-1 gap-6 bg-white px-3 py-6 lg:grid-cols-2 lg:rounded-3xl lg:px-6">
                {/* Left side - Order details */}
                <div className="flex flex-col gap-4 font-medium text-grayscale-700">
                    {/* Thank you message */}
                    <Skeleton className="h-9 w-3/4 lg:h-12 lg:w-2/3" />

                    {/* Buyer name */}
                    <Skeleton className="h-5 w-1/2" />

                    {/* Receive message */}
                    <Skeleton className="h-5 w-2/3" />

                    {/* Bank transfer header */}
                    <Skeleton className="h-6 w-1/3" />

                    {/* Bank details */}
                    <div className="flex flex-col gap-2">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-5 w-1/2" />
                    </div>

                    {/* Important notes header */}
                    <Skeleton className="h-6 w-1/4" />

                    {/* Important notes list */}
                    <div className="flex flex-col gap-2 px-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-4/5" />
                        <Skeleton className="h-4 w-3/4" />
                    </div>

                    {/* Warning box */}
                    <Skeleton className="h-20 w-full rounded-xl" />
                </div>

                {/* Right side - Order summary */}
                <div className="flex flex-col gap-4">
                    <Skeleton className="h-6 w-1/3" />
                    <Skeleton className="h-24 w-full rounded-xl" />
                    <Skeleton className="h-24 w-full rounded-xl" />
                    <Skeleton className="h-16 w-full rounded-xl" />
                </div>

                {/* Buttons section */}
                <div className="flex flex-row flex-wrap items-center justify-start gap-4">
                    <Skeleton className="h-10 w-32" />
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-10 w-36" />
                </div>
            </div>
        </ContainerPrimary>
    )
}
