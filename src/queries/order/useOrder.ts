import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { Orders, Pagination, ResultOrder } from './type'

const getOrdersByStatusApi = async (
    status: string
): Promise<Response<ResultOrder[]>> => {
    const response = await fetchWithAuth(`/v1/orders?offset=0&size=20&${status}`, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return response.json()
}

export enum OrdersTypeEnum {
    'returned' = 'status[0]=9',
    'canceled' = 'status[0]=5',
    'current' = 'status[0]=3&status[1]=4&status[2]=7&status[3]=1',
    'delivered' = 'status[0]=8',
}
export default function useOrder(type: OrdersTypeEnum): Orders {
    const orders = useQuery({
        queryKey: [type],
        //@ts-ignore
        queryFn: async () => await getOrdersByStatusApi(OrdersTypeEnum[type]),
    })

    const [pagination, setPagination] = useState<Pagination | undefined>(
        undefined
    )

    return {
        result: orders?.data?.result,
        success: orders.isSuccess,
        pagination,
        loading: orders.isLoading,
    }
}
