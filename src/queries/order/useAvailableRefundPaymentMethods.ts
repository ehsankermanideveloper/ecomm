import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type AvailableRefundPaymentMethodItem = {
    id: string
    title: string
    description: string
    type: string
    enabled: boolean,
    needsBankAccountDetails:boolean
}

type AvailableRefundPaymentMethodsResult = {
    items: AvailableRefundPaymentMethodItem[]
}

export default function useAvailableRefundPaymentMethods(
    orderCode: string,
    enabled: boolean
) {
    return useQuery({
        queryKey: [
            'available-refund-payment-methods-after-rejection',
            orderCode,
        ],
        queryFn: async (): Promise<Response<AvailableRefundPaymentMethodsResult>> =>
            await fetchWithAuth(
                `/v1/orders/${orderCode}/available-payment-methods-after-rejection`
            ).then((r) => r.json()),
        enabled: Boolean(orderCode) && enabled,
    })
}
