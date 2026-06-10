'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const REVIEWS_QUERY_KEY = 'reviews_q'
const SEARCH_DEBOUNCE_MS = 500

export default function useReviewsSearch() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const initialValue = searchParams.get(REVIEWS_QUERY_KEY) ?? ''
    const [searchValue, setSearchValue] = useState(initialValue)
    const [debouncedSearchValue, setDebouncedSearchValue] = useState(initialValue)

    // Sync state when URL changes externally (back/forward navigation)
    useEffect(() => {
        const urlValue = searchParams.get(REVIEWS_QUERY_KEY) ?? ''
        setSearchValue((prev) => (prev === urlValue ? prev : urlValue))
        setDebouncedSearchValue((prev) => (prev === urlValue ? prev : urlValue))
    }, [searchParams])

    useEffect(() => {
        const timerId = window.setTimeout(() => {
            setDebouncedSearchValue(searchValue)

            const nextParams = new URLSearchParams(searchParams.toString())
            const nextValue = searchValue.trim()

            if (nextValue) {
                nextParams.set(REVIEWS_QUERY_KEY, nextValue)
            } else {
                nextParams.delete(REVIEWS_QUERY_KEY)
            }

            const query = nextParams.toString()
            router.replace(query ? `${pathname}?${query}` : pathname, {
                scroll: false,
            })
        }, SEARCH_DEBOUNCE_MS)

        return () => window.clearTimeout(timerId)
    }, [searchValue, searchParams, pathname, router])

    return {
        searchValue,
        debouncedSearchValue,
        setSearchValue,
        clearSearch: () => setSearchValue(''),
    }
}
