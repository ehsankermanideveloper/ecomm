'use client'
import ReviewCount from '@/components/product/reviewCount'
import ProgressBar from '@/components/progress/bar'
import { Response } from '@/queries/types'
import { useQuery } from '@tanstack/react-query'
import { useLocale, useTranslations } from 'next-intl'
import { IRating, storeRating } from '../../_api'
import { Locale } from '@/i18n/routing'

interface StoreRatingsProps {
    storeSlug?: string
    initialData?: Response<IRating>
}

export default function StoreRatings({
    storeSlug,
    initialData,
}: StoreRatingsProps) {
    const t = useTranslations()
    const locale = useLocale() as Locale

    const { data } = useQuery({
        queryKey: ['store reviews', storeSlug],
        queryFn: async () => await storeRating({ locale: locale, storeSlug }),
        initialData,
    })

    return (
        <section className="flex flex-col gap-4 md:gap-8">
            <h3 className="text-lg font-bold text-grayscale-950 lg:text-2xl lg:leading-tight">
                {t('customer-review')}
            </h3>

            <div className="flex items-start max-md:flex-col">
                <div className="flex flex-1 flex-col items-start gap-4">
                    <p className="text-[2rem] font-bold leading-tight lg:text-3xl">
                        {data?.result?.avg} {t('outOf')} 5
                    </p>

                    <ReviewCount
                        rate={Number(data?.result?.avg)}
                        number={data?.result?.total}
                        title={
                            Number(data?.result?.total) > 0
                                ? undefined
                                : `(${t('without-comment')})`
                        }
                    />
                </div>

                <div className="flex w-full flex-col items-start gap-2">
                    {data?.success &&
                        data?.result?.ratings?.map(
                            ({ rate, percent }, index) => (
                                <ProgressBar
                                    key={`percent-${index}`}
                                    title={`${rate} ${t('star')}`}
                                    percent={percent}
                                    classNameBar="max-w-80 min-w-none"
                                />
                            )
                        )}
                </div>
            </div>
        </section>
    )
}
