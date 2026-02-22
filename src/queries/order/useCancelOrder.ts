import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

// Types برای درخواست لغو سفارش
export interface CancelOrderRequest {
    reasonId: string
    paymentMethodId?: string // اختیاری - اگر مقدار نداشت نباید ارسال شود
    additionalNotes?: string
    bankAccount?: {
        accountName: string
        accountType: string
        accountNumber: string
        bankId: string
    }
    orderCode: string
}

// Types برای پاسخ API
export interface CancelOrderResponse {
    // پاسخ API را بر اساس ساختار واقعی تنظیم کنید
    success: boolean
    message?: string
    // فیلدهای دیگر...
}

export type CancelOrderResult = CancelOrderResponse

/**
 * Hook برای لغو سفارش
 * API: POST /v1/orders/cancellation
 */
const useCancelOrder = () => {
    return useMutation<Response<CancelOrderResult>, Error, CancelOrderRequest>({
        mutationFn: async (data: CancelOrderRequest) => {
            const response = await fetchWithAuth('/v1/orders/cancellation', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })
            return response.json()
        },
    })
}

export default useCancelOrder
