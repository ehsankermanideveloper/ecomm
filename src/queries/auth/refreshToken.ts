import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    token?: string
    lang?: string
}

type DataType = {
    success: true | false
    result: {
        available: false | true
    }
}

// check user exist
export const refreshTokenApi = async ({ token }: Props) => {
    const response= await fetchWithAuth(`/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            token,
        }),
        
    })
    return response.json()
}
