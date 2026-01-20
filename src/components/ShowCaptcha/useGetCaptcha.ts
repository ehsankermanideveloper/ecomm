import { useQuery } from '@tanstack/react-query'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type CaptchaResponse = string // Assuming the backend returns the captcha as a string

async function fetchCaptcha(uid?: string): Promise<CaptchaResponse> {
    const response = await fetch(`${apiUrl}/v1/captcha`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            captchaKey: uid,
        }),
    })

    if (!response.ok) {
        throw new Error('Network response was not ok')
    }

    const reader = response.body?.getReader()
    const decoder = new TextDecoder()
    let result = ''

    while (true) {
        const data = await reader?.read()
        if (data?.done) break
        result += decoder.decode(data?.value)
    }

    return result
}

type UseGetCaptchaResult = {
    data: CaptchaResponse | undefined
    loading: boolean
    error: Error | null
}

export default function useGetCaptcha(uid?: string): UseGetCaptchaResult {
    const { data, isLoading, error } = useQuery<CaptchaResponse, Error>({
        queryKey: ['captcha', uid],
        queryFn: () => fetchCaptcha(uid),
        enabled: !!uid,
        refetchOnWindowFocus: false,
    })

    return {
        data,
        loading: isLoading,
        error: error || null,
    }
}
