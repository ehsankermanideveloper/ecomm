import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type OrderTrackingType = {
    id: string
    createdAt: string
    updatedAt: string
    deletedAt: null
    orderId: string
    type: number
    title: string
    description: { content: string }
}

export const getOrderHistory = async (
    orderId: string
): Promise<Response<OrderTrackingType[]>> => {
        const response = await fetchWithAuth(`/v1/admin/orders/status/${orderId}`)
    return await response.json()
}
