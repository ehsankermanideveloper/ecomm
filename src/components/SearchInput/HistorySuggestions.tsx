'use client'

import { Link } from '@/navigation'
import type { SearchAutocompleteResultType } from '@/queries/search/type'
import { useTranslations } from 'next-intl'
import type { FC } from 'react'
import RecentSearch from './RecentSearch'

export type HistorySuggestionsProps = {
    histories: SearchAutocompleteResultType['histories']
    sort?: string
    setOpenSuggestions?: (value: boolean) => void
}

const HistorySuggestions: FC<HistorySuggestionsProps> = ({
    histories,
    sort,
    setOpenSuggestions,
}) => {
    const t = useTranslations()

    if (!histories?.length) return null

    return (
        <section className="flex flex-col gap-3">
            <span className="px-2 text-sm font-bold uppercase text-gray-400">
                {t('recent-searches')}
            </span>
            <div className="flex flex-col">
                {histories.map((item, index) => (
                    <Link
                        key={item?.keyword}
                        href={{
                            pathname: '/search',
                            query: {
                                q: item.keyword,
                                ...(sort && { sort }),
                            },
                        }}
                    >
                        <RecentSearch
                            key={`history-${index}`}
                            keyword={item.keyword}
                            selectRecentSearch={() => setOpenSuggestions?.(false)}
                        />
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default HistorySuggestions
