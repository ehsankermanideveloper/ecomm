'use client'
import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

const getWishlistData = async (route?: string) => {
    const { accessToken } = await getSession()
    const url = route ? `${apiUrl}/wishlists/${route}` : `${apiUrl}/wishlists`
    return fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })
        .then((r) => r.json())
        .then((res) => {
            if (res) return res
        })
        .catch((err) => {
            if (err) return err
        })
}

export default getWishlistData
