import fetchWithAuth from "../fetchWithAuth/fetchWithAuth"

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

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
export const refreshTokenApi = async ({ token, lang = 'en' }: Props) => {
    return await fetchWithAuth(`${apiUrl}/auth/refresh?lang=${lang}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            token,
        }),
    }).then((r) => r.json())
}
