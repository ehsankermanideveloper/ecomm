import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ProductPLP } from '../productList/getProductList'
import { Response } from '../types'
import {
    WidgetsDataType,
    WidgetsResultType,
    WidgetsType,
} from './getWidgetsData'
import { Locale } from '@/i18n/routing'
import { defaultLocale } from '@/config'

export default function useTrendingProduct() {
    return useQuery({
        queryKey: ['trend-products'],
        queryFn: async (): Promise<Response<WidgetsType<ProductPLP>>> =>
            await fetchWithAuth(
                '/v1/market/trending-products?size=20&offset=0'
            ).then((r) => r.json()),
    })
}

const apiUrl = process.env.NEXT_PUBLIC_API_URL
export async function getTrendingProduct({
    locale,
}: {
    locale?: Locale
}): Promise<Response<WidgetsType<ProductPLP>>> {
    const widgetsResponse: Response<WidgetsType<ProductPLP>> = await fetch(
        `${apiUrl}/v1/market/trending-products?size=20&offset=0`,
        {
            headers: { 'Accept-Language': locale ?? defaultLocale },
            cache: 'force-cache',
            next: { revalidate: 5 * 60 },
        }
    ).then((r) => r?.json())

    return widgetsResponse || []
}
