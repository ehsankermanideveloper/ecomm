'use client'
import api from '@/lib/api'
import { getSession } from '@/utils/session'

const getWishlistData = async (route?: string) => {
    const { accessToken } = await getSession()
    const url = route ? `/wishlists/${route}` : `/wishlists`
    return await api(url, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${accessToken}`,
        },
    })
}

export default getWishlistData
