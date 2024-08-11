import api from '@/lib/api'
import { getSession } from '@/utils/session'

type Props = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
}

export default async ({
    productInstanceId,
    productId,
    productInstanceSlug,
}: Props) => {
    const { accessToken } = await getSession()

    const input = {
        type: 'favorite',
        productInstanceId,
        productId,
        productInstanceSlug,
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
