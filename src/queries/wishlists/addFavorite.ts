import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (productInstanceId: string) => {
    const { accessToken } = await getSession()

    const input = {
        type: 'favorite',
        productInstanceId,
    }
    return await api('/wishlists/items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(input),
    })
}
