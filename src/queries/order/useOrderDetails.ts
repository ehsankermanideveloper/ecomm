import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { ResultOrder } from './type'

export default function useOrderDetails(code: string) {
    const { data, isPending,refetch } = useQuery({
        queryKey: ['orderDetails', { code }],
        refetchOnMount: false,
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<ResultOrder>> =>
            await fetchWithAuth(`/v1/orders/${code}`).then((r) => r.json()),
    })

    return { success: data?.success, loading: isPending, result: data?.result,refetch }
}
