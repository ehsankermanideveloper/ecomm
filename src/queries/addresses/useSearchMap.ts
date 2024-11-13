import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type SearchMapResult = {
    address?: string
    lat?: number
    lng?: number
}

export default function useSearchMap(query: string) {
    return useQuery({
        queryKey: ['search map', { query }],
        queryFn: async (): Promise<Response<SearchMapResult[]>> => {
            if (query === '')
                return {
                    success: false,
                    result: [],
                    snackbar: {
                        type: 'warning',
                        message: '',
                    },
                }

            return await fetchWithAuth(
                `/locations/maps/auto-complete?q=${query}`
            ).then((r) => r.json())
        },
    })
}
