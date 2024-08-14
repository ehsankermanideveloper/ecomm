import { Search } from '@/components/SearchInput/type'
import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q?: string): Promise<Search> => {
    const { accessToken } = await getSession()

    const headers = { Authorization: `Bearer ${accessToken}` }

    const url = `/search/autocomplete${q ? `?q=${q}` : ''}`

    return api(url, { headers })
}
