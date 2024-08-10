import api from '@/lib/api'
import { getSession } from '@/utils/session'

export default async (productId: string, productInstanceSlug?: string) => {
    const { accessToken } = await getSession()

    return await api(
        `/wishlists/items/${productId}${productInstanceSlug ? `/${productInstanceSlug}` : ''}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        }
    )
}
