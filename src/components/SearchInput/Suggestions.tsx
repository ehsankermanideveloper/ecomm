'use client'
import useSearchAutocomplete from '@/queries/search/useSearchAutocomplete'
import { useTranslations } from 'next-intl'
import { forwardRef, useEffect, type FC } from 'react'
import RecentSearch from './RecentSearch'
import { SuggestionsProps } from './type'

const Suggestions: FC<SuggestionsProps> = forwardRef(
    ({
        searchKey,
        setSelectRecentSearch,
        setSelectTrendingSearch,
        setOpenSuggestions,
        handelRedirectToUrl = () => {},
    }) => {
        const { data: searchData } = useSearchAutocomplete({ q: searchKey })

        const t = useTranslations()
        const categoryWords = useTranslations()

        useEffect(() => {
            if (searchData?.success) setOpenSuggestions(true)
        }, [searchData])

        return (
            <div className="absolute left-0 top-12 z-[99] flex w-full flex-col gap-5 rounded-xl bg-white px-0 py-4 lg:p-4">
                {searchData?.result?.categories &&
                    searchData?.result?.categories?.length > 0 && (
                        <section className="flex flex-col gap-3 ps-2">
                            <span className="text-base font-bold text-black">
                                {t('categories')}
                            </span>
                            <ul className="flex max-h-60 flex-col gap-1 overflow-x-auto">
                                {searchData?.result?.categories?.map((item) => (
                                    <li
                                        onClick={() =>
                                            handelRedirectToUrl(
                                                `search/${item.category.url}`
                                            )
                                        }
                                        key={item.keyword}
                                        className="flex min-w-fit cursor-pointer flex-col items-start rounded-xl px-2 py-1 text-sm"
                                    >
                                        <span className="font-semibold text-grayscale-950">
                                            {item.keyword}
                                        </span>
                                        <section className="flex flex-row items-center justify-start gap-2">
                                            <span className="font-semibold text-grayscale-700">
                                                {t('in-category')}
                                            </span>
                                            <span className="font-bold text-primary-500">
                                                {item.category.name}
                                            </span>
                                        </section>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                {searchData?.result?.trends &&
                    searchData?.result?.trends?.length > 0 && (
                        <section className="flex flex-col gap-3 ps-2">
                            <span className="text-base font-bold text-black">
                                {categoryWords('trending-search')}
                            </span>
                            <ul className="flex flex-row gap-2 overflow-x-auto lg:flex-wrap">
                                {searchData?.result?.trends?.map((item) => (
                                    <li
                                        onClick={() =>
                                            setSelectTrendingSearch(
                                                item.keyword
                                            )
                                        }
                                        key={item.keyword}
                                        className="min-w-fit cursor-pointer rounded-xl bg-[#DEEBFB] p-2 lg:bg-[#F6F6F6]"
                                    >
                                        {item.keyword}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                {(searchData?.result?.histories?.length ?? 0) > 0 && (
                    <section className="flex flex-col gap-3">
                        <span className="ps-2 text-base font-bold text-black">
                            {categoryWords('recent-searches')}
                        </span>
                        <ul className="flex flex-col gap-2">
                            {searchData?.result?.histories?.map(
                                (item, index) => (
                                    <li key={`recent-item-${index}`}>
                                        <RecentSearch
                                            keyword={item.keyword}
                                            selectRecentSearch={() =>
                                                setSelectRecentSearch(
                                                    item.keyword
                                                )
                                            }
                                        />
                                    </li>
                                )
                            )}
                        </ul>
                    </section>
                )}
            </div>
        )
    }
)
export default Suggestions
