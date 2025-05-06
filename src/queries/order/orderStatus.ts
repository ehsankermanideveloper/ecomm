'use client'
import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { FormattedPrice, Price, Response } from '../types'

export type OrderStatusResult = {
    createdAt: string
    orderCode: string
    cart: {
        id: string
        invoice: {
            id: string
            createdAt: string
            updatedAt: string
            deletedAt: string
            total: FormattedPrice
            subTotal: FormattedPrice
            discount: FormattedPrice
            vatPercent: string
            vat: FormattedPrice
            shipmentAndHandling: FormattedPrice
            cartId: string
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
    const response = await fetchWithAuth(`/v1/orders/payment/status/${orderCode}`)

    return response.json()
}

export const usePaymentStatus = (orderCode: string) => {
    return useQuery({
        queryKey: [{ orderCode }],
        queryFn: () => getOrderStatusByIdAPI(orderCode),
    })
}
