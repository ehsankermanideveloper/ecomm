import fetchWithAuth from "../fetchWithAuth/fetchWithAuth"

const apiUrl = process.env.NEXT_PUBLIC_BASE_URL

type Props = {
    emailOrPhoneNumber?: string
    lang?: string
}

type DataType = {
    success: true | false
    result: {
        available: false | true
    }
}

// check user exist
export const checkUser = async ({ emailOrPhoneNumber, lang = 'en' }: Props) => {
    const response = await fetchWithAuth(`${apiUrl}/auth/check-user?lang=${lang}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            emailOrPhoneNumber,
        }),
    })
    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Login failed')
    }

    return response.json()
}
