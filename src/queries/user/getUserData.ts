import { InitUserDataType } from '@/_types/user'
import { LocaleCode } from '@/hooks/useLocale'
import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { UserAgeRangeEnum } from '../auth'

export enum ThemeEnum {
    SYSTEM = 'system',
    DARK = 'dark',
    LIGHT = 'light',
}

export const getUserDataInit =
    async (): Promise<Response<InitUserDataType> | null> => {
        const token = await getSession()
        const accessToken = token?.accessToken
        if (!accessToken) return null
        return await fetchWithAuth(`/v1/user/init`, {
            headers: {
                'Content-Type': 'application/json',
            },
        }).then((r) => r.json())
    }

export type UpdateUserDataProps = {
    firstName?: string
    lastName?: string
    avatarUrl?: string
    birthDate?: string
    idNumber?: string
    email?: string
    signInPreference?: 'otp'
    theme?: ThemeEnum
    ageRange?: UserAgeRangeEnum | string
}
export type UpdateUserDataResultProps = {
    success: boolean
    snackbar: {
        type: string
        message: {}
    }
}

export const updateUserDataAPI = async (
    userData: UpdateUserDataProps
): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/user/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    })
    return await response.json()
}

export type VerifyEmailOrPhoneAPIProps = {
    emailOrPhoneNumber: string
    code: string
}
type Result = {
    success: boolean
}

export const verifyEmailOrPhoneAPI = async (
    data: VerifyEmailOrPhoneAPIProps
): Promise<Response<Result>> => {
    const response = await fetchWithAuth(`/v1/user/verify`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}
export type ChangePasswordProps = {
    password: string
    newPassword: string
    refreshToken:string
}

export type ChangePasswordResponseType = {
    success: boolean
    error?: {
        code: number
        httpCode: number
        message: string
    }
    snackbar: {
        type: string
        message: string
    }
}

export const changePasswordAPI = async (
    data: ChangePasswordProps
): Promise<ChangePasswordResponseType> => {
    const response = await fetchWithAuth('/v1/user/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}

export const changeLanguageAPI = async (
    language: LocaleCode
): Promise<Response<null>> => {
    const response = await fetchWithAuth(
        `/v1/user/change-language/${language}`,
        {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
        }
    )
    return await response.json()
}

export type CreatePasswordProps = {
    password: string
}

export const createPasswordAPI = async (
    data: CreatePasswordProps
): Promise<ChangePasswordResponseType> => {
    const response = await fetchWithAuth('/v1/user/set-password', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}

type Props = {
    emailOrPhoneNumber?: string
    lang?: string
}

type UserCheckResult = {
    available: boolean
    hasPassword: boolean
    needCaptcha: boolean
}

export const userCheck = async ({
    emailOrPhoneNumber,
    lang = 'en',
}: Props): Promise<Response<UserCheckResult>> => {
    const response = await fetchWithAuth(`/v1/user/check/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            emailOrPhoneNumber,
        }),
    })

    return await response.json()
}

// Contact Change API Functions for Phone Number Update
