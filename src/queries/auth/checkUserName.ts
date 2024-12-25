import { Response } from '../types'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber?: string
    lang?: string
}

type Result = {
    available: false | true
    hasPassword: boolean
    needCaptcha: boolean
}

// check user exist
export const checkUser = async ({
    emailOrPhoneNumber,
    lang = 'en',
}: Props): Promise<Response<Result>> => {
    const response = await fetch(`${apiUrl}/auth/check-user?lang=${lang}`, {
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
