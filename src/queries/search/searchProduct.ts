import api from '@/lib/api'
import { getSession } from '@/utils/session'

type Props = { q: string; offset?: number; size?: string }

export default async ({ q, offset, size }: Props) => {
    const { accessToken } = await getSession()

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {}

    return api(
        `/search/global?offset=${offset ?? 0}&size=${size ?? 20}&q=${q}`,
        { headers }
    )
}
