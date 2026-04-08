import { useQuery } from '@tanstack/react-query'
import getOrderRefundDetailsFetch from './getOrderRefundDetailsFetch'

export default function useOrderRefundDetails(
    orderCode: string | undefined,
    enabled: boolean
) {
    return useQuery({
        queryKey: ['order-refund-details', orderCode],
        queryFn: () => getOrderRefundDetailsFetch(orderCode!),
        enabled: !!orderCode && enabled,
    })
}
