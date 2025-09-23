import { InitUserDataType } from '@/_types/user'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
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
    userInit: InitUserDataType
    permissions: string[]
}

export const loginByPassword = async (
    data: Props
): Promise<Response<ResponseData>> => {
    const response = await fetchWithAuth(`/v1/auth/signIn`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}
