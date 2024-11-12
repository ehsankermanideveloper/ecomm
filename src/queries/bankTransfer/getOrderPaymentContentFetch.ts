import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Price, Response } from '../types'

export type PaymentContentResultType = {
    description: {
        html: string
    }
    totalPrice: { fixed: Price }
}

export default async function getOrderPaymentContentFetch(
    orderCode: string
): Promise<Response<PaymentContentResultType>> {
    return await fetchWithAuth(
        `/orders/payment-method-content/${orderCode}`
    ).then((r) => r.json())
}
