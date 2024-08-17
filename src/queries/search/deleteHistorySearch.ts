import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (keyword: string) => {
    const { accessToken } = await getSession()

    const headers = {
        Authorization: `Bearer ${accessToken}`,
    }

    return await api(`/search/history?keyword=${keyword}`, {
        method: 'DELETE',
        headers,
    })
}
