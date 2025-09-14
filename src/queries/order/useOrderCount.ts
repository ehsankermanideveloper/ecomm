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

export enum OrderTabEnum {
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED',
    RETURNED = 'RETURNED',
    PAYMENT_PENDING = 'PAYMENT_PENDING',
    PENDING = 'PENDING',
}

type OrderCount = {
    count: string
    query: string
    title: string
    type: OrderTabEnum
}

export const getOrdersCountApi = async (): Promise<Response<OrderCount[]>> => {
    const res = await fetchWithAuth('/v1/orders/tabs')
    return res.json()
}

export const getOrdersApi = async (
    status?: number[]
): Promise<Response<OrderCount[]>> => {
    const res = await fetchWithAuth(`/v1/orders/status?${status && arrayToQueryString({ name: 'status', value: status })}`
    )
    return res.json()
}

export default function useOrderList(type?: string | null) {
 

    const orderCounts = useQuery({
        refetchOnMount:false,
        queryKey: ['orders-Status'],
        queryFn: getOrdersCountApi,
    })

   

    const orders = useInfiniteQuery({
        queryKey: ['Orders', type],
        enabled: !!type,
        refetchOnMount:false,
        queryFn: async ({ pageParam }): Promise<Response<ResultOrder[]>> => {
            const params = new URLSearchParams({
                size: '50',
                offset: pageParam?.toString() || '0',
            })

            const response = await fetchWithAuth(`/v1/orders/tabs/${type}?${params.toString()}`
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
