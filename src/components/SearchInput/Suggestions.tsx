'use client'
import useFilterQuery from '@/hooks/useFilterQuery'
import useSearchAutocomplete from '@/queries/search/useSearchAutocomplete'
import type { FC } from 'react'
import CategorySuggestions from './CategorySuggestions'
import HistorySuggestions from './HistorySuggestions'
import SearchForLink from './SearchForLink'
import TrendingSuggestions from './TrendingSuggestions'

export type SuggestionsProps = {
    searchKey: string
    setOpenSuggestions?: (value: boolean) => void
    handelRedirectToUrl?: (url: string) => void
}

interface SuggestionState {
    categories: any[]
    trends: any[]
    histories: any[]
}

const Suggestions: FC<SuggestionsProps> = ({
    searchKey,
    setOpenSuggestions,
}) => {
    const { sort } = useFilterQuery()

    const { data, isLoading } = useSearchAutocomplete({ q: searchKey })

    const hasAnyData =
        (data?.result?.autoComplete?.length &&
            data?.result?.autoComplete?.length > 0) ||
        (data?.result?.categories.length &&
            data?.result?.categories.length > 0) ||
        (data?.result?.trends.length && data?.result?.trends.length > 0) ||
        (data?.result?.histories.length && data?.result?.histories.length > 0)

    if (isLoading && !hasAnyData) return null
    if (!searchKey && !hasAnyData) return null

    return (
        <div className="absolute left-0 top-12 z-[99] flex w-full flex-col gap-5 rounded-xl border border-gray-100 bg-white px-0 py-4 shadow-2xl lg:p-4">
            {searchKey && (
                <SearchForLink
                    searchKey={searchKey}
                    href={{
                        pathname: '/search',
                        query: { q: searchKey, ...(sort && { sort }) },
                    }}
                    onNavigate={() => setOpenSuggestions?.(false)}
                />
            )}

            <hr className="border-gray-50" />

            <CategorySuggestions
                categories={data?.result?.categories ?? []}
                setOpenSuggestions={setOpenSuggestions}
            />

            <TrendingSuggestions
                trends={data?.result?.trends ?? []}
                searchKey={searchKey}
                sort={sort}
                setOpenSuggestions={setOpenSuggestions}
            />

            <HistorySuggestions
                histories={data?.result?.histories ?? []}
                sort={sort}
                setOpenSuggestions={setOpenSuggestions}
            />
        </div>
    )
}

export default Suggestions
