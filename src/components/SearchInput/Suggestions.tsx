'use client'
import useSearchAutocomplete from '@/queries/search/useSearchAutocomplete'
import { forwardRef, useEffect, useRef, type FC } from 'react'
import { useOnClickOutside } from 'usehooks-ts'
import RecentSearch from './RecentSearch'
import { SuggestionsProps } from './type'
import { useTranslations } from 'next-intl'

const Suggestions: FC<SuggestionsProps> = forwardRef(
    ({
        setSelectRecentSearch,
        setSelectTrendingSearch,
        setOpenSuggestions,
    }) => {
        const { data: searchData } = useSearchAutocomplete()

        const containerRef = useRef(null)
        const t = useTranslations('header.search')

        useOnClickOutside(containerRef, () => setOpenSuggestions(false))

        useEffect(() => {
            if (searchData?.success) setOpenSuggestions(true)
        }, [searchData])

        return (
            <div
                className="absolute left-0 top-12 z-[99] flex w-full flex-col gap-5 rounded-xl bg-white px-0 py-4 lg:p-4"
                ref={containerRef}
            >
                <section className="flex flex-col gap-3 ps-2">
                    <span className="text-base font-bold text-black">
                        {t('trending')}
                    </span>
                    <ul className="flex flex-row gap-2 overflow-x-auto lg:flex-wrap">
                        {searchData?.result?.trends?.map((item) => (
                            <li
                                onClick={() =>
                                    setSelectTrendingSearch(item.keyword)
                                }
                                key={item.keyword}
                                className="min-w-fit cursor-pointer rounded-xl bg-[#DEEBFB] p-2 lg:bg-[#F6F6F6]"
                            >
                                {item.keyword}
                            </li>
                        ))}
                    </ul>
                </section>

                {searchData?.result?.histories?.length &&
                    searchData?.result?.histories?.length > 0 && (
                        <section className="flex flex-col gap-3">
                            <span className="ps-2 text-base font-bold text-black">
                                {t('recent')}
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
