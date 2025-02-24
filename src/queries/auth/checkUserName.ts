import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber?: string
    lang?: string
}

type Result = {
    available: boolean
    hasPassword: boolean
    needCaptcha: boolean
}


export const checkUser = async ({
    emailOrPhoneNumber,
    lang = 'en',
}: Props): Promise<Response<Result>> => {
    const response = await fetchWithAuth(`/auth/check-user`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            emailOrPhoneNumber,
        }),
    })
    // if (!response.ok) {
    //     const errorData = await response.json()
    //     throw new Error(errorData?.snackbar?.message || 'Login failed')
    // }

    return await response.json()
}
