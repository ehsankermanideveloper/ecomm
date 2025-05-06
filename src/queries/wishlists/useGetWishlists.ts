'use client'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const getWishlistData = async (route?: string) => {
    const url = `/v1/wishlists${route ? `/${route}` : ''}`
    return fetchWithAuth(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
    })
}

export default getWishlistData
