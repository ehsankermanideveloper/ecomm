import { Search } from '@/components/SearchInput/type'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (q?: string): Promise<Search> => {
    const url = `/v1/search/autocomplete${q ? `?q=${q}` : ''}`

    return fetchWithAuth(url).then((r) => r.json())
}
