import { useMutation } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ChooseRefundPaymentMethodAfterRejectionParams = {
    orderCode: string
    paymentMethodId: string
}

/**
 * PUT /v1/orders/{orderCode}/choose-payment-method-after-rejection
 */
export function useChooseRefundPaymentMethodAfterRejection() {
    return useMutation({
        mutationKey: ['choose-refund-payment-method-after-rejection'],
        mutationFn: async ({
            orderCode,
            paymentMethodId,
        }: ChooseRefundPaymentMethodAfterRejectionParams): Promise<
            Response<unknown>
        > => {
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
        },
    })
}

export type SubmitRefundBankDetailsParams = {
    orderCode: string
    accountName: string
    accountNumber: string
    accountType?: string
    bankId: string
}

/**
 * PUT /v1/orders/{orderCode}/refund-payment-details/bank-account
 */
export function useSubmitRefundBankDetails() {
    return useMutation({
        mutationKey: ['submit-refund-bank-details'],
        mutationFn: async ({
            orderCode,
            accountName,
            accountNumber,
            accountType = 'other',
            bankId,
        }: SubmitRefundBankDetailsParams): Promise<Response<unknown>> => {
            const res = await fetchWithAuth(
                `/v1/orders/${orderCode}/refund-payment-details/bank-account`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        accountName,
                        accountNumber,
                        accountType,
                        bankId,
                    }),
                }
            )

            return res.json()
        },
    })
}