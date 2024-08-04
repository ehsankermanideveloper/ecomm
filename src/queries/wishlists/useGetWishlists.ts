import { getSession } from '@/utils/session'
import { useEffect, useState } from 'react'

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

export default function useGetWishlists(route?: string) {
    const { accessToken } = getSession()
    const [result, setResult] = useState<any>(null)

    const url = route ? `${apiUrl}/wishlists/${route}` : `${apiUrl}/wishlists`

    useEffect(() => {
        fetch(url, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
            },
        })
            .then((r) => r.json())
            .then((res) => {
                if (res) setResult(res)
            })
            .catch((err) => {
                if (err) setResult(err)
            })
    }, [accessToken])

    return result
}
