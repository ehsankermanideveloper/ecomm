import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useMutation } from '@tanstack/react-query'

const apiUrl = process.env.NEXT_PUBLIC_API_URL

export type SendCodeResponse = {
    type: 'PHONE' | 'EMAIL'
    ts: number
    ttl: number
    hasPassword: boolean
    signInPreference: 'otp'
    message: string
}

export type SendCodeToCurrentPhoneParams = {
    emailOrPhoneNumber: string
    captchaCode?: {}
    captchaKey?: {}
}
export const sendCodeToCurrentPhone = async ({
    emailOrPhoneNumber,
    captchaCode,
    captchaKey,
}: SendCodeToCurrentPhoneParams): Promise<Response<SendCodeResponse>> => {
    return await fetchWithAuth(`/v1/user/contact-change/current/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhoneNumber, captchaCode, captchaKey }),
    }).then((r) => r.json())
}

export type VerifyCurrentPhoneParams = {
    emailOrPhoneNumber: string
    code: string
}

export type VerifyCurrentPhoneResponse = {
    type: 'PROFILE_PHONE_UPDATE'
    token: string
    inputType: 'PHONE' | 'EMAIL'
    verified: boolean
}

export const verifyCurrentPhone = async (
    data: VerifyCurrentPhoneParams
): Promise<Response<VerifyCurrentPhoneResponse>> => {
    return await fetchWithAuth(`/v1/user/contact-change/current/verify`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
}

export const sendCodeToNewPhone = async ({
    emailOrPhoneNumber,
    captchaCode,
    captchaKey,
    token,
}: SendCodeToCurrentPhoneParams & { token: string }): Promise<
    Response<SendCodeResponse>
> => {
    return await fetch(`${apiUrl}/v1/user/contact-change/new`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ emailOrPhoneNumber, captchaCode, captchaKey }),
    }).then((r) => r.json())
}

export type VerifyNewPhoneParams = {
    code: string
    emailOrPhoneNumber: string
    token: string
}

export const verifyNewPhone = async ({
    code,
    emailOrPhoneNumber,
    token,
}: VerifyNewPhoneParams): Promise<Response<null>> => {
    const response = await fetch(
        `${apiUrl}/v1/user/contact-change/new/verify`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ code, emailOrPhoneNumber }),
        }
    )
    return await response.json()
}

export const useUserProfile = () => {
    const sendCodeToCurrent = useMutation({
        mutationFn: sendCodeToCurrentPhone,
    })

    const verifyCurrentPhoneOTP = useMutation({
        mutationFn: verifyCurrentPhone,
    })

    const sendCodeToNew = useMutation({
        mutationFn: sendCodeToNewPhone,
    })

    const verifyNewPhoneOTP = useMutation({
        mutationFn: verifyNewPhone,
    })

    return {
        sendCodeToCurrent,
        verifyCurrentPhoneOTP,
        sendCodeToNew,
        verifyNewPhoneOTP,
    }
}
