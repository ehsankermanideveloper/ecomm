'use client'
import { useEffect, useState, type FC } from 'react'
import Content from './Content'
import { cn } from '@/lib/utils'
import { useRouter } from '@/navigation'

interface indexProps {
    className?: string
}

const SearchInput: FC<indexProps> = ({ className }) => {
    const router = useRouter()
    const [openSuggestions, setOpenSuggestions] = useState<boolean>(false)
    const [selectTrendingSearch, setSelectTrendingSearch] = useState('')
    const [selectRecentSearch, setSelectRecentSearch] = useState('')

    const handleSetOpenSuggestions = (e: boolean) => {
        setSelectTrendingSearch('')
        setSelectRecentSearch('')
        setOpenSuggestions(e)
    }
    const handelSetSelectTrendingSearch = (e: string) => {
        setOpenSuggestions(false)
        setSelectTrendingSearch(e)
    }
    const handelSetSelectRecentSearch = (e: string) => {
        setOpenSuggestions(false)
        setSelectRecentSearch(e)
    }

    useEffect(() => {
        // @ts-expect-error
        if (selectRecentSearch) router.push(`/search?q=${selectRecentSearch}`)
        if (selectTrendingSearch)
            // @ts-expect-error
            router.push(`/search?q=${selectTrendingSearch}`)
    }, [selectRecentSearch, selectTrendingSearch])

    return (
        <>
            <Content
                setSelectRecentSearch={handelSetSelectRecentSearch}
                setSelectTrendingSearch={handelSetSelectTrendingSearch}
                className="hidden lg:flex"
                openSuggestions={openSuggestions}
                setOpenSuggestions={handleSetOpenSuggestions}
            />
            <div
                className={cn(
                    'lg:hidden',
                    openSuggestions &&
                        'fixed bottom-0 left-0 right-0 top-0 z-[60] bg-white lg:hidden'
                )}
            >
                <Content
                    setSelectRecentSearch={handelSetSelectRecentSearch}
                    setSelectTrendingSearch={handelSetSelectTrendingSearch}
                    className="mx-auto mt-4 max-w-[90%]"
                    openSuggestions={openSuggestions}
                    setOpenSuggestions={(e) => e && handleSetOpenSuggestions(e)}
                />
            </div>
        </>
    )
}
export default SearchInput
