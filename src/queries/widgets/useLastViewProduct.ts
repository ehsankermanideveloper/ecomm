import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import { WidgetsType } from './getWidgetsData'
import useUserData from '../user/useUserData'

export default function useLastViewProduct() {
    const { userData } = useUserData()
    return useQuery({
        queryKey: ['last-view-products'],
        queryFn: async (): Promise<Response<WidgetsType<ProductPLP>>> =>
            await fetchWithAuth(
                `/v1/market/last-viewed-products?size=10&offset=0`
            ).then((r) => r.json()),
        enabled: !!userData,
    })
}
