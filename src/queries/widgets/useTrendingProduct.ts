import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import { WidgetsType } from './getWidgetsData'

export default function useTrendingProduct() {
    return useQuery({
        queryKey: ['trend-products'],
        queryFn: async (): Promise<Response<WidgetsType<ProductPLP>>> =>
            await fetchWithAuth(
                '/v1/market/trending-products?size=20&offset=0'
            ).then((r) => r.json()),
    })
}
