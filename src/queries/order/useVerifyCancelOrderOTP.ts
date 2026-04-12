import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

// Types برای درخواست تأیید OTP
export interface VerifyCancelOrderOTPRequest {
    orderCode: string
    code: string
}

// Types برای پاسخ API
export interface VerifyCancelOrderOTPResponse {
    success: boolean
    message?: string
}

export type VerifyCancelOrderOTPResult = VerifyCancelOrderOTPResponse

/**
 * Hook برای تأیید OTP لغو سفارش
 * API: POST /api/v1/orders/cancellation/verify
 */
const useVerifyCancelOrderOTP = () => {
    return useMutation<
        Response<VerifyCancelOrderOTPResult>,
        Error,
        VerifyCancelOrderOTPRequest
    >({
        mutationFn: async (data: VerifyCancelOrderOTPRequest) => {
            const response = await fetchWithAuth(
                '/v1/orders/cancellation/verify',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                }
            )
            return response.json()
        },
    })
}

export default useVerifyCancelOrderOTP
