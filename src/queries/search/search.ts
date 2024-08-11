import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q: string) => {
    const { accessToken } = await getSession()

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {}

    return api(`/search/autocomplete?q=${q}`, { headers })
}
