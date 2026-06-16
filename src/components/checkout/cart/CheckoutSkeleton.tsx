import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function CheckoutSkeleton() {
    return (
        <div className="w-full bg-white pb-20 md:pb-0">
            {/* Mobile Stepper */}
            <div className="block border-b px-4 py-3 md:hidden">
                <div className="flex items-center justify-between">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="flex flex-1 items-center">
                            <div className="flex flex-col items-center gap-1">
                                <Skeleton
                                    className={cn(
                                        'h-6 w-6 rounded-full',
                                        index === 0 && 'bg-primary/30'
                                    )}
                                />
                                <Skeleton className="h-3 w-12" />
                            </div>

                            {index !== 3 && (
                                <Skeleton className="mx-2 h-px flex-1 rounded-none" />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="mx-auto flex min-h-screen w-full max-w-[1400px] flex-col gap-10 px-4 py-6 md:flex-row md:px-10 md:py-14 lg:gap-20">
                {/* Main Content - در RTL این سمت راست قرار می‌گیرد */}
                <div className="flex flex-1 flex-col gap-10">
                    <div className="hidden justify-start md:flex">
                        <CheckoutStepsSkeleton />
                    </div>

                    <div className="block md:hidden">
                        <OrderSummarySkeleton mobile />
                    </div>
                </div>

                {/* Order Summary - در RTL این سمت چپ قرار می‌گیرد */}
                <div className="hidden shrink-0 md:block">
                    <OrderSummarySkeleton />
                </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between border-t bg-white px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] md:hidden">
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-5 w-20" />
                </div>

                <Skeleton className="h-12 w-[230px] rounded-xl" />
            </div>
        </div>
    )
}

function CartItemSkeleton() {
    return (
        <div className="flex w-full flex-col items-center gap-5 md:items-start">
            <div className="flex w-full max-w-[520px] flex-col items-center gap-4 md:max-w-none md:items-start">
                <div className="flex w-full items-start justify-center gap-5 md:justify-start">
                    <Skeleton className="h-24 w-28 shrink-0 rounded-xl md:h-28 md:w-32" />

                    <div className="flex flex-col items-start gap-3">
                        <Skeleton className="h-5 w-48 md:w-56" />
                        <Skeleton className="h-4 w-28" />
                        <Skeleton className="h-4 w-36" />

                        <div className="flex items-center gap-3">
                            <Skeleton className="h-6 w-16 rounded-full" />
                            <Skeleton className="h-4 w-12" />
                            <Skeleton className="h-5 w-16" />
                        </div>
                    </div>
                </div>

                <div className="mt-2 flex w-full max-w-[360px] items-center justify-between md:max-w-[380px]">
                    <Skeleton className="h-10 w-10 rounded-lg" />
                    <Skeleton className="h-10 w-28 rounded-lg" />
                </div>
            </div>
        </div>
    )
}

function OrderSummarySkeleton({ mobile = false }: { mobile?: boolean }) {
    return (
        <div
            className={cn(
                'w-full rounded-2xl bg-grayscale-50 p-4 md:w-[420px] md:p-6',
                mobile && 'mb-20 rounded-b-none rounded-t-2xl'
            )}
        >
            <div className="mb-8 flex justify-start">
                <Skeleton className="h-6 w-32" />
            </div>

            <div className="mb-8 flex gap-2">
                <Skeleton className="h-10 flex-1 rounded-lg" />
                <Skeleton className="h-10 w-28 rounded-lg md:w-32" />
            </div>

            <div className="space-y-5">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between"
                    >
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-4 w-28" />
                    </div>
                ))}
            </div>

            <div className="mt-10 flex items-center justify-between">
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-32" />
            </div>

            <Skeleton className="mt-8 hidden h-14 w-full rounded-xl md:block" />

            <div className="mt-7 hidden justify-center md:flex">
                <Skeleton className="h-4 w-36" />
            </div>
        </div>
    )
}

export function CheckoutStepsSkeleton() {
    return (
        <div className="flex w-[360px] flex-col gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
                <section key={index}>
                    <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center">
                            <Skeleton className={cn('h-9 w-9 rounded-full')} />

                            {index !== 3 && (
                                <Skeleton className="mt-2 h-8 w-px rounded-none" />
                            )}
                        </div>

                        <div className="space-y-2 pt-1">
                            <Skeleton className="h-5 w-28" />
                            <Skeleton className="h-4 w-36" />
                        </div>
                    </div>
                    {index == 0 && <section className='ms-32 '>
                    <CartItemSkeleton  />
                    </section>
                    }
                </section>
            ))}
        </div>
    )
}
