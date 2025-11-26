import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import { WidgetsType } from './getWidgetsData'

export default function useLastViewProduct() {
    return useQuery({
        queryKey: ['last-view-products'],
        queryFn: async (): Promise<Response<WidgetsType<ProductPLP>>> =>
            await fetchWithAuth('/v1/market/last-viewed-products').then((r) =>
                r.json()
            ),
    })
}
