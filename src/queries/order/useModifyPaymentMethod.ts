import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ModifyPaymentMethodParams = {
    orderCode: string
    /** Handler name from API (e.g. STRIPE, ON_DELIVERY, BANK_TRANSFER) */
    paymentMethodType: string
}

/**
 * API: POST /v1/orders/modify-payment-method/{orderCode}
 * Body: { paymentMethodType: "STRIPE" }
 */
export default function useModifyPaymentMethod() {
    return useMutation({
        mutationKey: ['modify-payment-method'],
        mutationFn: async ({
            orderCode,
            paymentMethodType,
        }: ModifyPaymentMethodParams): Promise<Response<unknown>> => {
            const res = await fetchWithAuth(
                `/v1/orders/modify-payment-method/${orderCode}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ paymentMethodType }),
                }
            )
            return res.json()
        },
    })
}
