'use client'
import { useState, useEffect, type FC } from 'react'
import useSearchAutocomplete from '@/queries/search/useSearchAutocomplete'
import { useTranslations } from 'next-intl'
import RecentSearch from './RecentSearch'
import useFilterQuery from '@/hooks/useFilterQuery'

export type SuggestionsProps = {
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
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
    setSelectRecentSearch,
    setSelectTrendingSearch,
    setOpenSuggestions,
    handelRedirectToUrl = () => {},
}) => {
    const t = useTranslations()
    const { sort } = useFilterQuery()

    const [suggestions, setSuggestions] = useState<SuggestionState>({
        categories: [],
        trends: [],
        histories: [],
    })

    const { data, isLoading } = useSearchAutocomplete({ q: searchKey })

    useEffect(() => {
        if (data?.result) {
            setSuggestions({
                categories: data.result.categories || [],
                trends: data.result.trends || [],
                histories: data.result.histories || [],
            })
        }
    }, [data])

    const hasAnyData =
        suggestions.categories.length > 0 ||
        suggestions.trends.length > 0 ||
        suggestions.histories.length > 0

    if (isLoading && !hasAnyData) return null
    if (!searchKey && !hasAnyData) return null

    return (
        <div className="absolute left-0 top-12 z-[99] flex w-full flex-col gap-5 rounded-xl border border-gray-100 bg-white px-0 py-4 shadow-2xl lg:p-4">
            {searchKey && (
                <div
                    onClick={() => {
                        handelRedirectToUrl(
                            `search?q=${searchKey}${sort ? '&sort=' + sort : ''}`
                        )
                        setOpenSuggestions?.(false)
                    }}
                    className="cursor-pointer rounded-lg px-3 py-2 transition-all hover:bg-gray-50"
                >
                    <p className="text-sm">
                        {t('search-for')}{' '}
                        <span className="font-bold text-primary-600">
                            «{searchKey}»
                        </span>
                    </p>
                </div>
            )}

            <hr className="border-gray-50" />

            {/* بخش دسته‌بندی‌ها با استفاده از State */}
            {suggestions.categories.length > 0 && (
                <section className="flex flex-col gap-3 px-2">
                    <span className="text-sm font-bold uppercase tracking-wider text-gray-400">
                        {t('categories')}
                    </span>
                    <ul className="custom-scrollbar flex max-h-52 flex-col gap-1 overflow-y-auto">
                        {suggestions.categories.map((item, idx) => (
                            <li
                                key={`cat-${idx}`}
                                onClick={() => {
                                    handelRedirectToUrl(
                                        `search/${item.category.url}`
                                    )
                                    setOpenSuggestions?.(false)
                                }}
                                className="group flex cursor-pointer flex-col rounded-lg p-2 transition-colors hover:bg-primary-50"
                            >
                                <span className="text-sm font-medium text-gray-900 group-hover:text-primary-700">
                                    {item.keyword}
                                </span>
                                <div className="flex items-center gap-1 text-[11px] text-gray-500">
                                    <span>{t('in-category')}</span>
                                    <span className="font-bold text-primary-500">
                                        {item.category.name}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* بخش ترندها با استفاده از State */}
            {suggestions.trends.length > 0 && (
                <section className="flex flex-col gap-3 px-2">
                    <span className="text-sm font-bold uppercase text-gray-400">
                        {t('trending-search')}
                    </span>
                    <div className="flex flex-wrap gap-2">
                        {suggestions.trends.map((item, idx) => (
                            <button
                                key={`trend-${idx}`}
                                onClick={() => {
                                    setSelectTrendingSearch(item.keyword)
                                    setOpenSuggestions?.(false)
                                }}
                                className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all hover:bg-primary-100 hover:text-primary-700"
                            >
                                {item.keyword}
                            </button>
                        ))}
                    </div>
                </section>
            )}

            {/* بخش تاریخچه با استفاده از State */}
            {suggestions.histories.length > 0 && (
                <section className="flex flex-col gap-3">
                    <span className="px-2 text-sm font-bold uppercase text-gray-400">
                        {t('recent-searches')}
                    </span>
                    <div className="flex flex-col">
                        {suggestions.histories.map((item, index) => (
                            <RecentSearch
                                key={`history-${index}`}
                                keyword={item.keyword}
                                selectRecentSearch={() => {
                                    setSelectRecentSearch(item.keyword)
                                    setOpenSuggestions?.(false)
                                }}
                            />
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

export default Suggestions
