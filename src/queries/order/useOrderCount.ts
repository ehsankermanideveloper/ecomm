const size = process.env.NEXT_PUBLIC_ORDER_LIST_SIZE
import arrayToQueryString from '@/lib/arrayToQueryString'
import {
    keepPreviousData,
    useInfiniteQuery,
    useQuery,
} from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { ResultOrder } from './type'

type OrderCount = {
    count: string
    type: 1 | 2 | 3 | 4 | 5 | 6
    title: string
}

export const getOrdersCountApi = async (): Promise<Response<OrderCount[]>> => {
    const res = await fetchWithAuth('/orders/status')
    return res.json()
}

export const getOrdersApi = async (
    status?: number[]
): Promise<Response<OrderCount[]>> => {
    const res = await fetchWithAuth(
        `/orders/status?${status && arrayToQueryString({ name: 'status', value: status })}`
    )
    return res.json()
}

export default function useOrderList(
    status?: string | number | (number | string)[]
) {
    const orderCounts = useQuery({
        queryKey: ['orders-Status'],
        queryFn: getOrdersCountApi,
    })

    const orders = useInfiniteQuery({
        queryKey: ['Orders', status],
        enabled: !!status,
        queryFn: async ({ pageParam }): Promise<Response<ResultOrder[]>> => {
            const response = await fetchWithAuth(
                `/orders?size=${size}&offset=${pageParam}&${status && arrayToQueryString({ name: 'status', value: status })}`
            )
            return await response.json()
        },

        initialPageParam: 0,
        getPreviousPageParam: (firstPage) =>
            firstPage?.pagination?.currentPage || 1 - 1,
        getNextPageParam: (lastPage) =>
            lastPage &&
            lastPage.pagination &&
            lastPage.pagination.currentPage !== undefined
                ? lastPage.pagination.currentPage + 1
                : null,
        placeholderData: keepPreviousData,
    })

    return { orderCounts, orders }
}
