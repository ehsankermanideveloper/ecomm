<<<<<<< HEAD
import { Search } from '@/components/SearchInput/type'
import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q?: string): Promise<Search> => {
    const { accessToken } = await getSession()

    const headers = { Authorization: `Bearer ${accessToken}` }

    const url = `/search/autocomplete${q ? `?q=${q}` : ''}`

    return api(url, { headers })
=======
import { SearchAutocomplete } from '@/components/SearchInput/type'
import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q: string): Promise<SearchAutocomplete> => {
    const { accessToken } = await getSession()

    return await api(`/search/autocomplete?q=${q}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    })
>>>>>>> 3b202c51fe2f2accf3778b1e6f79969062a38970
}
