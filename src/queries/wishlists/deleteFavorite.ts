import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (productInstanceId: string) => {
    const { accessToken } = await getSession()

    return await api(`/wishlists/items/${productInstanceId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })
}
