import type { FC } from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'
import { SuggestionsProps } from './type'
import deleteHistorySearch from '@/queries/search/deleteHistorySearch'

const Suggestions: FC<SuggestionsProps> = ({
    setSelectRecentSearch,
    setSelectTrendingSearch,
    search,
}) => {
    const result = search?.result

    const histories = result?.histories
    const autoComplete = result?.autoComplete
    const categories = result?.categories

    const removeHandle = (keyword: string) => {
        ;async () => {
            const res = await deleteHistorySearch(keyword)

            console.log('delete search history === ', res)
        }
    }

    return (
        <div className="absolute left-0 top-12 z-50 flex w-full flex-col gap-5 rounded-xl bg-white px-0 py-4 lg:p-4">
            <section className="flex flex-col gap-3 ps-2">
                <span className="text-base font-bold text-black">
                    Trending Search
                </span>
                <ul className="flex flex-row gap-2 overflow-x-auto lg:flex-wrap">
                    {[
                        "father's day card",
                        'Swimsuit women',
                        'Portable fan',
                        'Sunscreen',
                    ].map((item) => (
                        <li
                            onClick={() => setSelectTrendingSearch(item)}
                            key={item}
                            className="min-w-fit cursor-pointer rounded-xl bg-[#DEEBFB] p-2 lg:bg-[#F6F6F6]"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </section>
            <section className="flex flex-col gap-3">
                <span className="ps-2 text-base font-bold text-black">
                    Recent searches
                </span>
                <ul className="flex flex-col gap-2">
                    {histories?.map((item, index) => (
                        <li
                            onClick={() => setSelectRecentSearch(item.keyword)}
                            key={`item-${index}`}
                            className="flex flex-row items-center justify-between rounded-xl text-base font-normal"
                        >
                            <span className="flex cursor-pointer flex-row items-center gap-2">
                                <Image
                                    alt="time"
                                    width={14}
                                    height={14}
                                    className="h-[14px] w-[14px]"
                                    src={'/icons/time.svg'}
                                />
                                {item.keyword}
                            </span>
                            <Button
                                onClick={() => removeHandle(item.keyword)}
                                variant="ghost"
                            >
                                Remove
                            </Button>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
export default Suggestions
