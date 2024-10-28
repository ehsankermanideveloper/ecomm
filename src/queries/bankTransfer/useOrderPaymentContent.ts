import { useQuery } from '@tanstack/react-query'
import getOrderPaymentContentFetch from './getOrderPaymentContentFetch'

export default function useOrderPaymentContent(orderCode: string) {
    return useQuery({
        queryKey: ['order-payment-content', { orderCode }],
        queryFn: () => getOrderPaymentContentFetch(orderCode),
    })
}
