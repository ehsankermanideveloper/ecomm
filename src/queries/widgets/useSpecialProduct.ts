import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import { WidgetsType } from './getWidgetsData'
import useUserData from '../user/useUserData'

export default function useSpecialProduct() {
    const { accessToken } = useUserData()
    return useQuery({
        queryKey: ['special-products'],
        queryFn: async (): Promise<Response<WidgetsType<ProductPLP>>> =>
            await fetchWithAuth(
                '/v1/market/special-offers?size=10&offset=0'
            ).then((r) => r.json()),

        enabled: !!accessToken,
    })
}
