'use client'

import { Link } from '@/navigation'
import type { SearchAutocompleteResultType } from '@/queries/search/type'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'

export type TrendingSuggestionsProps = {
    trends: SearchAutocompleteResultType['trends']
    searchKey: string
    sort?: string
    setOpenSuggestions?: (value: boolean) => void
}

const TrendingSuggestions: FC<TrendingSuggestionsProps> = ({
    trends,
    searchKey,
    sort,
    setOpenSuggestions,
}) => {
    const t = useTranslations()

    if (!trends?.length) return null

    return (
        <section className="flex flex-col gap-3 px-2">
            <span className="text-sm font-bold uppercase text-gray-400">
                {t('trending-search')}
            </span>
            <div className="flex flex-wrap gap-2">
                {trends.map((item, idx) => (
                    <Link
                        href={{
                            pathname: '/search',
                            query: {
                                q: searchKey,
                                ...(sort && { sort }),
                            },
                        }}
                        key={`trend-${idx}`}
                        onClick={() => setOpenSuggestions?.(false)}
                        className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all hover:bg-primary-100 hover:text-primary-700"
                    >
                        {item.keyword}
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default TrendingSuggestions
