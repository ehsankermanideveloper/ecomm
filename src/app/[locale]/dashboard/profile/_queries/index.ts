import fetchWithAuth from '@/queries/fetchWithAuth/fetchWithAuth'
import { Response } from '@/queries/types'
import { useMutation } from '@tanstack/react-query'

export type SendCodeResponse = {
    type: 'PHONE' | 'EMAIL'
    ts: number
    ttl: number
    hasPassword: boolean
    signInPreference: 'otp'
    message: string
}

export const sendCodeToCurrentPhone = async (
    emailOrPhoneNumber: string
): Promise<Response<SendCodeResponse>> => {
    return await fetchWithAuth(`/v1/user/contact-change/current/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhoneNumber }),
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
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    }).then((r) => r.json())
}

export const sendCodeToNewPhone = async (
    emailOrPhoneNumber: string
): Promise<Response<SendCodeResponse>> => {
    return await fetchWithAuth(`/v1/user/contact-change/new`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrPhoneNumber }),
    }).then((r) => r.json())
}

export type VerifyNewPhoneParams = {
    code: string
    emailOrPhoneNumber: string
}

export const verifyNewPhone = async (
    data: VerifyNewPhoneParams
): Promise<Response<null>> => {
    const response = await fetchWithAuth(`/v1/user/contact-change/new/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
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
