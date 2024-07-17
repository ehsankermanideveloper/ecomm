import type { FC } from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'

interface SuggestionsProps {
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
}

const Suggestions: FC<SuggestionsProps> = ({
    setSelectRecentSearch,
    setSelectTrendingSearch,
}) => {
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
                    {[
                        'mobile phones',
                        'macbook',
                        'kids care',
                        'iphone 13',
                        'bed sheets',
                    ].map((item) => (
                        <li
                            onClick={() => setSelectRecentSearch(item)}
                            key={item}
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
                                {item}
                            </span>
                            <Button variant="ghost">Remove</Button>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    )
}
export default Suggestions
