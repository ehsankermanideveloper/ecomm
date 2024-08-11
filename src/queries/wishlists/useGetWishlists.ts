'use client'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

const getWishlistData = async (route?: string) => {
    const url = route ? `/wishlists/${route}` : `${apiUrl}/wishlists`
    return fetchWithAuth(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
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
