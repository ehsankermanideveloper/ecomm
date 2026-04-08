import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import type { Response } from '../types'

export type ChooseRefundPaymentMethodAfterRejectionParams = {
    orderCode: string
    paymentMethodId: string
}

async function chooseRefundPaymentMethodAfterRejection(
    params: ChooseRefundPaymentMethodAfterRejectionParams
): Promise<Response<unknown>> {
    const { orderCode, paymentMethodId } = params
    const res = await fetchWithAuth(
        `/v1/orders/${orderCode}/choose-payment-method-after-rejection`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ paymentMethodId }),
        }
    )
    return res.json()
}

export default function useChooseRefundPaymentMethodAfterRejection(
    options?: UseMutationOptions<
        Response<unknown>,
        Error,
        ChooseRefundPaymentMethodAfterRejectionParams
    >
) {
    return useMutation({
        mutationKey: ['choose-refund-payment-method-after-rejection'],
        mutationFn: chooseRefundPaymentMethodAfterRejection,
        ...options,
    })
}
