'use client'
import useReviewRating from '@/hooks/useReviewRating'
import { cn } from '@/lib/utils'
import ProgressBar from '../bar'
import { useTranslations } from 'next-intl'

type Props = {
    className?: string
    productInstanceSlug: string
}

export default function ProgressbarProductRating({
    className,
    productInstanceSlug,
}: Props) {
    const t = useTranslations()
    const data = useReviewRating(productInstanceSlug)

    if (data?.result?.ratings) console.log(data?.result?.ratings)

    return (
        <div className={cn('flex flex-col items-start gap-2', className)}>
            {data?.success &&
                data?.result?.ratings
                    ?.toReversed()
                    ?.map(({ rate, percent }, index) => (
                        <ProgressBar
                            key={`percent-${index}`}
                            title={`${rate} ${t('star')}`}
                            percent={percent}
                        />
                    ))}
        </div>
    )
}
