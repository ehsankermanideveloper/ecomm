const apiUrl = process.env.NEXT_PUBLIC_API_URL

import { InitUserDataType } from '@/_types/user'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export enum UserAgeRangeEnum {
    AGE_13_24 = '13_24',
    AGE_25_34 = '25_34',
    AGE_35_44 = '35_44',
    AGE_45_PLUS = '45+',
}

export enum TypeOfAction {
    FORGOTPASSWORD = 'FORGOTPASSWORD',
    SIGNIN = 'SIGNIN',
    SIGNUP = 'SIGNUP',
    SIGNUP_V2 = 'SIGNUP_V2',
}

type Props = {
    emailOrPhoneNumber: string
    code: string
    type: TypeOfAction
    firstName?: string
    lastName?: string
    birthDate?: string
    email?: string
    password?: string
    ageRange?: UserAgeRangeEnum | string
}
export enum AuthUserNameInputType {
    'PHONE' = 'PHONE',
    'EMAIL' = 'EMAIL',
}
export type OTPResponse = {
    token: {
        available?: boolean
        accessToken: string
        refreshToken: string
        userInit: InitUserDataType
    }
    verified: boolean
    type: TypeOfAction
    inputType: AuthUserNameInputType
}

export const verifyOTP = async (
    data: Props
): Promise<Response<OTPResponse>> => {
    const response = await fetchWithAuth(`/v1/auth/verify-code`, {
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
