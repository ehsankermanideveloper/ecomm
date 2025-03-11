const apiUrl = process.env.NEXT_PUBLIC_API_URL

import { Response } from '../types'

export enum TypeOfAction {
    FORGOTPASSWORD = 'FORGOTPASSWORD',
    SIGNIN = 'SIGNIN',
    SIGNUP = 'SIGNUP',
}

type Props = {
    emailOrPhoneNumber: string
    code: string
    firstName?: string
    lastName?: string
    birthDate?: string
    type: TypeOfAction
}

export type LoginResponseData = {
    token: {
        accessToken: string
        refreshToken: string
    }
    permissions: string[]
}
export type ForgetResponseData = {
    token: string
    permissions: string[]
}

export const verifyOTP = async (
    data: Props
): Promise<Response<LoginResponseData | ForgetResponseData>> => {
    const response = await fetch(`${apiUrl}/auth/verify-code`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.snackbar?.message || 'Login failed')
    }

    return await response.json()
}
