import { InputType } from '@/components/auth/VerifyEmailOrMobile'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

type Props = {
    emailOrPhoneNumber?: string
}
type ForgotPasswordResult = {
    ttl: number
    ts: number
    message?: string
    hasPassword?: boolean
}
export const forgotPassword = async ({
    emailOrPhoneNumber,
}: Props): Promise<Response<ForgotPasswordResult>> => {
    const response = await fetchWithAuth(`/v1/auth/forgot-password`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            emailOrPhoneNumber,
        }),
    })

    return await response.json()
}
