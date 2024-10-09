'use client'
import { forwardRef, useEffect, useRef, type FC } from 'react'
import { Button } from '../ui/button'
import Image from 'next/image'
import { SuggestionsProps } from './type'
import deleteHistorySearch from '@/queries/search/deleteHistorySearch'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import search from '@/queries/search/search'
import { useOnClickOutside } from 'usehooks-ts'

const Suggestions: FC<SuggestionsProps> = forwardRef(
    ({
        setSelectRecentSearch,
        setSelectTrendingSearch,
        setOpenSuggestions,
    }) => {
        const { data } = useQuery({
            queryKey: ['search'],
            queryFn: async () => await search(),
        })
        const result = data?.result

        const histories = result?.histories
        const autoComplete = result?.autoComplete
        const categories = result?.categories
        const trends = result?.trends

        const containerRef = useRef(null)

        const queryClient = useQueryClient()
        const deleteHistoryMutation = useMutation({
            mutationKey: ['delete-history-search'],
            mutationFn: deleteHistorySearch,
            onSuccess: async (res) => {
                if (res.success)
                    queryClient.refetchQueries({
                        queryKey: ['search'],
                        type: 'active',
                    })
            },
        })

        const removeHandle = (keyword: string) => {
            deleteHistoryMutation.mutate(keyword)
        }

        useOnClickOutside(containerRef, () => setOpenSuggestions(false))

        useEffect(() => {
            if (data?.success) setOpenSuggestions(true)
        }, [data])

        return (
            <div
                className="absolute left-0 top-12 z-[99] flex w-full flex-col gap-5 rounded-xl bg-white px-0 py-4 lg:p-4"
                ref={containerRef}
            >
                <section className="flex flex-col gap-3 ps-2">
                    <span className="text-base font-bold text-black">
                        Trending Search
                    </span>
                    <ul className="flex flex-row gap-2 overflow-x-auto lg:flex-wrap">
                        {trends?.map((item) => (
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
                {histories?.length > 0 && (
                    <section className="flex flex-col gap-3">
                        <span className="ps-2 text-base font-bold text-black">
                            Recent searches
                        </span>
                        <ul className="flex flex-col gap-2">
                            {histories?.map((item, index) => (
                                <li
                                    key={`item-${index}`}
                                    className="flex flex-row items-center justify-between rounded-xl text-base font-normal"
                                >
                                    <span
                                        className="flex cursor-pointer flex-row items-center gap-2"
                                        onClick={() =>
                                            setSelectRecentSearch(item.keyword)
                                        }
                                    >
                                        <Image
                                            alt="time"
                                            width={14}
                                            height={14}
                                            className="h-[0.875rem] w-[0.875rem]"
                                            src={'/icons/time.svg'}
                                        />
                                        {item.keyword}
                                    </span>
                                    <Button
                                        onClick={() =>
                                            removeHandle(item.keyword)
                                        }
                                        variant="ghost"
                                    >
                                        Remove
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        )
    }
)
export default Suggestions
