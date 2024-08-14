'use client'
import useReviewRating from '@/hooks/useReviewRating'
import { cn } from '@/lib/utils'
import ProgressBar from '../progress__bar'

type Props = {
    className?: string
    productInstanceSlug: string
}

export default function ProgressbarProductRating({
    className,
    productInstanceSlug,
}: Props) {
    const data = useReviewRating(productInstanceSlug)

    return (
        <div className={cn('flex flex-col items-start gap-2', className)}>
            {data?.success &&
                data?.result.ratings.map(({ rate, percent }) => (
                    <ProgressBar title={`${rate} star`} percent={percent} />
                ))}
        </div>
    )
}
