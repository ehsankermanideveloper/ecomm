'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchCitiesCache } from '../api'


const CITIES_CACHE_QUERY_KEY = ['customerCity', 'citiesCache'] as const

export function useCitiesCache() {
    return useQuery({
        queryKey: CITIES_CACHE_QUERY_KEY,
        queryFn: async () => {
            const res = await fetchCitiesCache()
            if (!res.success || !res.result) return []
            return res.result
        },
        staleTime: 1000 * 60 * 10, // 10 minutes
    })
}
