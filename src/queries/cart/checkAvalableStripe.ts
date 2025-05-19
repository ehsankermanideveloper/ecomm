'use client'

import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type Result = {
    available: boolean
}

export const useCheckStripe = () => {
    const result = useQuery({
        queryKey: [],
        queryFn: async (): Promise<Response<Result>> =>
            (
                await fetchWithAuth('/v2/carts/check-stripe', {
                    method: 'POST',
                })
            ).json(),
    })

    return result
}
