import { Skeleton } from '@/components/ui/skeleton'

export default function PaymentIssueSkeleton() {
  return (
    <div className="mx-auto flex max-w-[600px] flex-col gap-4 lg:gap-10 font-medium text-grayscale-700">
      {/* Title */}
      <Skeleton className="h-7 w-3/4 lg:h-10" />

      {/* Paragraph 1 */}
      <Skeleton className="h-4 w-full" />

      {/* Paragraph 2 (label + second line) */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-5/6" />
      </div>

      {/* Paragraph 3 */}
      <Skeleton className="h-4 w-4/5" />

      {/* Paragraph 4 */}
      <Skeleton className="h-4 w-3/5" />

      {/* Warning box */}
      <div className="flex items-start gap-2.5 rounded-xl   p-4 text-sm font-normal text-yellow-700">
        {/* Danger icon placeholder */}
        <Skeleton className="h-5 w-5 rounded-full" />
        <div className="space-y-2 w-full">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>

      {/* Actions (desktop) */}
      <div className="hidden items-center justify-end gap-6 lg:flex lg:flex-row">
        {/* Contact support button skeleton */}
        <Skeleton className="h-10 w-48 rounded-md" />
        {/* Retry payment button skeleton */}
        <Skeleton className="h-10 w-48 rounded-md" />
      </div>
    </div>
  )
}
