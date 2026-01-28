'use client'

import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import SearchPage from '@/components/searchPage'
import { fetchInitialSearch, searchQueryKey } from '../_queries/search'

interface SearchClientWrapperProps {
    q: string
    locale: string
}

export default function SearchClientWrapper({
    q,
    locale,
}: SearchClientWrapperProps) {
    const queryKey = useMemo(() => searchQueryKey(q, locale), [q, locale])

    const { data: initialData } = useQuery({
        queryKey,
        queryFn: () => fetchInitialSearch({ q, locale }),
        enabled: !!q,
        staleTime: 1000 * 60 * 10, // 10 minutes
        gcTime: 1000 * 60 * 30,
        refetchOnWindowFocus: false,
        refetchOnMount: false,
    })

    const products = initialData?.result?.products
    const hasInitialProducts = !!products?.length

    return (
        <SearchPage
            initialData={initialData}
            hasInitialProducts={hasInitialProducts}
        />
    )
}
