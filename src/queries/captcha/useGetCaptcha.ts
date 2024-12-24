const apiUrl = process.env.NEXT_PUBLIC_API_URL

import { useEffect, useState } from 'react'

export default function useGetCaptcha(uid: string) {
    const [data, setData] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiUrl}/captcha?lang=en`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        captchaKey: uid,
                    }),
                })
                const reader = response?.body?.getReader()
                const decoder = new TextDecoder()
                let result = ''

                while (true) {
                    const response = await reader?.read().then((data) => data)

                    if (response?.done) break
                    result += decoder.decode(response?.value)
                    setData(
                        (prevData) => prevData + decoder.decode(response?.value)
                    )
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
