import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type OrderStatusResult = {
    createdAt: string
    orderCode: string
    cart: {
        id: string
        invoice: {
            id: string
            totalPrice: number
        }
        paymentMethod: {
            id: string
            name: string
            description: string
        }
    }
}

export const getOrderStatusByIdAPI = async (
    orderCode: string
): Promise<Response<OrderStatusResult>> => {
    const response = await fetchWithAuth(`/orders/payment/status/${orderCode}`)

    return response.json()
}

export const usePaymentStatus = (orderCode: string) => {
    return useQuery({
        queryKey: [orderCode],
        queryFn: () => getOrderStatusByIdAPI(orderCode),
    })
}
