const size = process.env.NEXT_PUBLIC_ORDER_LIST_SIZE
import arrayToQueryString from '@/lib/arrayToQueryString'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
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
    const res = await fetchWithAuth(
        `/v1/orders/status?${status && arrayToQueryString({ name: 'status', value: status })}`
    )
    return res.json()
}

export default function useOrderList(
    type?: string | null,
    page: number = 1,
    searchQuery?: string
) {
    const orderCounts = useQuery({
        queryKey: ['orders-Status'],
        queryFn: getOrdersCountApi,
    })

    // Use the environment variable or default to 5
    const pageSize = parseInt(size || '5', 10)

    const orders = useQuery({
        queryKey: ['Orders', type, page, searchQuery],
        enabled: !!type,

        queryFn: async (): Promise<Response<ResultOrder[]>> => {
            // Backend uses: size = perPage, offset = page number (0-based)
            // Frontend pages are 1-based, so convert: offset = page - 1
            const offset = page - 1
            const params = new URLSearchParams({
                size: pageSize.toString(),
                offset: offset.toString(),
            })

            // Add search query if provided
            if (searchQuery && searchQuery.trim()) {
                params.append('q', searchQuery.trim())
            }

            const response = await fetchWithAuth(
                `/v1/orders/tabs/${type}?${params.toString()}`
            )
            const data = await response.json()

            // Add pageSize to pagination if not present
            if (data.pagination && !data.pagination.pageSize) {
                data.pagination.pageSize = pageSize
            }

            return data
        },

        placeholderData: keepPreviousData,
    })

    return { orderCounts, orders }
}
