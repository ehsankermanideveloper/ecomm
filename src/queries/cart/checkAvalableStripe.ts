'use client'

import { useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'

type Result = {
    countryCode: string
}

export const useCheckStripe = (): boolean => {
    const { data, error, isLoading } = useQuery({
        queryKey: [],
        queryFn: async (): Promise<Result> =>
            (await fetch('http://ip-api.com/json/?fields=countryCode')).json(),
    })

    useEffect(() => {
        console.log(data?.countryCode)
    }, [data])

    if (isLoading) return false
    if (data?.countryCode === 'AF' || data?.countryCode === 'IR') return false

    return true
}
