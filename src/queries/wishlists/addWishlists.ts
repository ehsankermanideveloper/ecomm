import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Data =
    | { title?: string }
    | {
          type?: 'favorite'
          additionalValue?: string
          productId?: string
      }

export default async function addWishlists(route?: string, data?: Data) {
    const { accessToken } = await getSession()

    const url = route ? `${apiUrl}/wishlists/${route}` : `${apiUrl}/wishlists`

    const res = await fetchWithAuth(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(data),
    })

    const result = await res.json()

    return result
}
