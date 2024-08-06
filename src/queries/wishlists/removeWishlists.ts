import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

export default async function removeWishlist(productId: string) {
    const { accessToken } =await getSession()

    const url = `${apiUrl}/wishlists/items/${productId}`

    const res = await fetch(url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })

    const result = await res.json()

    return result
}
