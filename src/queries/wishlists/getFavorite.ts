import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async () => {
    const { accessToken } = await getSession()
    return await api('/wishlists/items', {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })
}
