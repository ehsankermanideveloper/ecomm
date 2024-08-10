
const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

import { useEffect, useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default function useGetCaptcha(uid: string) {
    const [data, setData] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetchWithAuth(`${apiUrl}/captcha?lang=en`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        captchaKey: uid,
                    }),
                })
                const reader = response.body.getReader()
                const decoder = new TextDecoder()
                let result = ''

                while (true) {
                    const { done, value } = await reader.read()

                    if (done) break
                    result += decoder.decode(value)
                    setData((prevData) => prevData + decoder.decode(value))
                }
            } catch (error) {
                console.error('Error reading stream', error)
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [uid])

    return { data, loading }
}
