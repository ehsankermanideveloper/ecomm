import { Search } from '@/components/SearchInput/type'
import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q: string): Promise<Search> => {
    const { accessToken } = await getSession()

    const headers = { Authorization: `Bearer ${accessToken}` }

    return api(`/search/autocomplete?q=${q}`, { headers })
}
