import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { Response } from '../types'
import { InputType } from '@/components/auth/VerifyEmailOrMobile'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = {
    emailOrPhoneNumber: string
    captchaCode?: string
    captchaKey?: string
    otpRequired?: boolean
}

export type ResultSendOTP = {
    ttl: number
    ts: number
    message?: string
    hasPassword?: boolean
    type: InputType
}

export async function sendOTP(data: Props): Promise<Response<ResultSendOTP>> {
    const response = await fetchWithAuth(`/v1/auth/send-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    return await response.json()
}

export const useSendOTP = () => {
    return useMutation({
        mutationFn: sendOTP,
        onSuccess: ({ success, error, result }) => {
            if (!success) {
                toast.info(result?.message)
            }
        },
        retry:1
    })
}
