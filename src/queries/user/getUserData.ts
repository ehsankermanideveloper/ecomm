import { InitUserDataType } from '@/_types/user'
import { LocaleCode } from '@/hooks/useLocale'
import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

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
): Promise<null> => {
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

export type SendCodeCurrentPhoneResponse = {
    success: boolean
    snackbar: {
        type: string
        message: string
    }
    result?: {
        ttl: number
    }
}

export const sendCodeToCurrentPhone = async (): Promise<
    Response<SendCodeCurrentPhoneResponse>
> => {
    const response = await fetchWithAuth(
        `/v1/user/contact-change/current/send-code`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        }
    )
    return await response.json()
}

export type VerifyCurrentPhoneResponse = {
    success: boolean
    snackbar: {
        type: string
        message: string
    }
    result?: {
        token: string
    }
}

export type VerifyCurrentPhoneParams = {
    code: string
}

export const verifyCurrentPhone = async (
    data: VerifyCurrentPhoneParams
): Promise<Response<VerifyCurrentPhoneResponse>> => {
    const response = await fetchWithAuth(
        `/v1/user/contact-change/current/verify`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        }
    )
    return await response.json()
}

export type SendCodeToNewPhoneResponse = {
    success: boolean
    snackbar: {
        type: string
        message: string
    }
    result?: {
        ttl: number
    }
}

export type SendCodeToNewPhoneParams = {
    phone: string
    token: string
}

export const sendCodeToNewPhone = async (
    data: SendCodeToNewPhoneParams
): Promise<Response<SendCodeToNewPhoneResponse>> => {
    const response = await fetchWithAuth(`/v1/user/contact-change/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            phone: data.phone,
        }),
    })
    return await response.json()
}

export type VerifyNewPhoneResponse = {
    success: boolean
    snackbar: {
        type: string
        message: string
    }
}

export type VerifyNewPhoneParams = {
    code: string
    token: string
}

export const verifyNewPhone = async (
    data: VerifyNewPhoneParams
): Promise<Response<VerifyNewPhoneResponse>> => {
    const response = await fetchWithAuth(`/v1/user/contact-change/new/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    return await response.json()
}
