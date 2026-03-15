import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { PaymentStatusEnum, ResultOrder } from './type'
import { useEffect } from 'react'

export default function useOrderDetails(code: string) {
    const { data, isPending, refetch, isFetching } = useQuery({
        queryKey: ['orderDetails', { code }],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<ResultOrder>> =>
            await fetchWithAuth(`/v1/orders/${code}`).then((r) => r.json()),
    })

    useEffect(() => {
        const timer = setTimeout(() => {
            if (
                data?.result?.paymentStatus === PaymentStatusEnum.PENDING &&
                data?.result?.paymentMethod?.handlerName === 'STRIPE'
            ) {
                refetch()
            }
        }, 5000)

        return () => clearTimeout(timer)
    }, [isFetching])

    return {
        success: data?.success,
        loading: isPending,
        result: data?.result,
        refetch,
    }
}
