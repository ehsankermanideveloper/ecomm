import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ShipmentResultType = {
    id: string
    title: string
    description: string
    duration: {
        days: number
        hours: number
    }
    cost: number
    active: boolean
}

export const getShipmentMethodFetch = async (productInstanceId?: string) => {
    return await fetchWithAuth(
        `/v1/shipment-method/product-instance/${productInstanceId}`
    ).then((r) => r.json())
}

export default function useShipmentMethod(productInstanceId?: string) {
    return useQuery({
        enabled: !!productInstanceId,
        queryKey: ['shipment-method'],
        refetchOnWindowFocus: false,
        queryFn: async (): Promise<Response<ShipmentResultType[]>> =>
            await getShipmentMethodFetch(productInstanceId),
    })
}
