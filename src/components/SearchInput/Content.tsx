'use client'
import { cn } from '@/lib/utils'
import { useState, type FC } from 'react'
import Suggestions from './Suggestions'
import { useQuery } from '@tanstack/react-query'
import searchProduct from '@/queries/search/searchProduct'
import search from '@/queries/search/search'
import { useRouter } from '@/navigation'

const Icon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
    >
        <path
            d="M18.75 18.75L15.4404 15.4464M15.4404 15.4464C16.5227 14.3656 17.1923 12.8716 17.1923 11.2212C17.1923 7.92338 14.5189 5.25 11.2212 5.25C7.92338 5.25 5.25 7.92338 5.25 11.2212C5.25 14.5189 7.92338 17.1923 11.2212 17.1923C12.8685 17.1923 14.36 16.5252 15.4404 15.4464Z"
            stroke="#070707"
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </svg>
)

interface ContentProps {
    openSuggestions: boolean
    setOpenSuggestions?: (event: boolean) => void
    setSelectRecentSearch: (value: string) => void
    setSelectTrendingSearch: (value: string) => void
    className?: string
}

const Content: FC<ContentProps> = ({
    openSuggestions,
    setOpenSuggestions,
    setSelectTrendingSearch,
    setSelectRecentSearch,
    className,
}) => {
    const router = useRouter()

    const [searchKey, setSearchKey] = useState<string>()

    const { data: searchData } = useQuery({
        queryKey: ['search'],
        queryFn: () => search(searchKey),
    })

    return (
        <div
            className={cn(
                'relative my-auto flex h-14 w-full max-w-[533px] flex-row items-center justify-start gap-2 rounded-[8px] bg-[#f0f7fe] px-3 py-2',
                className
            )}
        >
            <Icon />
            <input
                className="w-full bg-transparent hover:bg-transparent focus:outline-none"
                placeholder="Search Any things at E-Comme online Store"
                onFocus={() => setOpenSuggestions(true)}
                onBlur={() => setOpenSuggestions(false)}
                onChange={(e) => setSearchKey(e.currentTarget.value)}
            />
            {openSuggestions && (
                <Suggestions
                    setSelectRecentSearch={setSelectRecentSearch}
                    setSelectTrendingSearch={setSelectTrendingSearch}
                    searchData={searchData}
                />
            )}
        </div>
    )
}
export default Content
