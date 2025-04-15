import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

const searchByUrlApi = async (url: string): Promise<Response<null>> => {
    const response = await fetchWithAuth(url)
    return response.json()
}

export const useSearchByURL = (url?: string | null) => {
    return useQuery({
        queryKey: ['search-by-url', url],
        queryFn: () => searchByUrlApi(url ?? ''),
        enabled: !!url,
    })
}
