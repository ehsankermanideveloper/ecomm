import { getSession } from '@/utils/session'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

export const refreshTokenApi = async () => {
    const { refreshToken } = await getSession()
    return await fetch(`${apiUrl}/v1/auth/refresh`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
        },
        body: JSON.stringify({ token: refreshToken }),
    }).then((res) => res.json())
}
