import { InitUserDataType } from '@/_types/user'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type SignupAPIProps = {
    token: string
    email?: string
    phone?: string
    firstName: string
    lastName: string
    password: string
    birthDate?: string
    ageRange?: string
}
export type SignUpResponse = {
    refreshToken: string
    accessToken: string
    available: boolean
    ttl?: number
    userInit: InitUserDataType
}

export const signupAPI = async (
    data: SignupAPIProps
): Promise<Response<SignUpResponse>> => {
    const res = await fetchWithAuth('/v1/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return res.json()
}
