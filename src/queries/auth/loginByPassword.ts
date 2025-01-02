import { Response } from '../types'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

type Props = {
    emailOrPhoneNumber: string
    password: string
    captchaCode?: string
    captchaKey?: string
}

type ResponseData = {
    token: {
        accessToken: string
        refreshToken: string
    }
    permissions: string[]
}

export const loginByPassword = async (
    data: Props
): Promise<Response<ResponseData>> => {
    const response = await fetch(`${apiUrl}/auth/signIn?lang=en`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}
