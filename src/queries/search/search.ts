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
}
