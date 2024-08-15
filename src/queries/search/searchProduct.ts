import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (q: string, offset?: string, size?: string) => {
    const { accessToken } = await getSession()

    const headers = { Authorization: `Bearer ${accessToken}` }

    return api(
        `/search/global?offset=${offset ?? 0}&size=${size ?? 20}&q=${q}`,
        { headers }
    )
}
