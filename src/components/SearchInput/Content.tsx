'use client'
import { cn } from '@/lib/utils'

import useFilterQuery from '@/hooks/useFilterQuery'
import { Add } from 'iconsax-react'
import { useTranslations } from 'next-intl'
import {
    useParams,
    usePathname,
    useRouter,
    useSearchParams,
} from 'next/navigation'
import { FormEvent, useEffect, useRef, useState, type FC } from 'react'
import Suggestions from './Suggestions'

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
    handelRedirectToUrl?: (url: string) => void
    className?: string
}

const Content: FC<ContentProps> = ({
    openSuggestions,
    setOpenSuggestions,
    setSelectTrendingSearch,
    setSelectRecentSearch,
    handelRedirectToUrl = () => {},
    className,
}) => {
    const searchParams = useSearchParams()
    const q = searchParams.get('q') as string
    const pathname = usePathname()
    const { sort } = useFilterQuery()

    const { locale, slug } = useParams()
    const { push } = useRouter()
    const searchRef = useRef<HTMLInputElement>(null)
    const t = useTranslations()

    const [searchInputText, setSearchInputText] = useState<string>(q)
    const [searchKey, setSearchKey] = useState<string>('')

    type ParamsType = {
        q: string
    }

    // const setParamsFn = (params: Partial<ParamsType>) => {
    //     const newParams = new URLSearchParams(searchParams.toString())

    //     Object.keys(params).forEach((key) => {
    //         const value = params[key as keyof ParamsType]

    //         if (value) {
    //             newParams.set(key, value)
    //         } else {
    //             newParams.delete(key)
    //         }
    //     })

    //     push(`${pathname}?${newParams.toString()}`)
    // }

    useEffect(() => {
        if (searchKey !== q) setSearchKey(q)
    }, [q])

    useEffect(() => {
        const searchTimeout = setTimeout(() => {
            setSearchInputText(searchKey)
            // if (setOpenSuggestions) setOpenSuggestions(true)
        }, 500)
        return () => clearTimeout(searchTimeout)
    }, [searchKey])

    // useEffect(() => {
    //     if (!slug && pathname.includes('search'))
    //         setParamsFn({ q: searchInputText })
    // }, [searchInputText])

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (searchKey) {
            if (setOpenSuggestions) setOpenSuggestions(false)
            push(
                `/${locale}/search?q=${searchKey}${!!sort ? '&sort=' + sort : ''}`
            )
        }
    }

    const handleRemove = () => {
        setSearchKey('')
        setSearchInputText('')
    }

    return (
        <div className={cn('relative', className)}>
            <form
                onSubmit={handleSubmit}
                className="my-auto flex h-10 w-full max-w-[33.3125rem] flex-row items-center justify-start gap-2 rounded-[0.5rem] bg-primary-50 px-3 py-2"
            >
                <Icon />
                <input
                    ref={searchRef}
                    className="h-10 w-full truncate bg-transparent placeholder:text-xs hover:bg-transparent focus:outline-none lg:placeholder:text-base"
                    placeholder={t(
                        'Search-Any-things-at-Chaharsough-online-Store'
                    )}
                    onFocus={() => {
                        setOpenSuggestions?.(true)
                    }}
                    onChange={(e) => setSearchKey(e.target.value)}
                    value={searchKey}
                    defaultValue={q}
                />
                {searchKey && (
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute end-3 top-5 z-10 -translate-y-1/2"
                    >
                        <Add size={24} className="rotate-45" />
                    </button>
                )}
            </form>
            {openSuggestions && (
                <Suggestions
                    setOpenSuggestions={setOpenSuggestions}
                    setSelectRecentSearch={setSelectRecentSearch}
                    setSelectTrendingSearch={setSelectTrendingSearch}
                    searchKey={searchInputText}
                    handelRedirectToUrl={handelRedirectToUrl}
                />
            )}
        </div>
    )
}
export default Content
