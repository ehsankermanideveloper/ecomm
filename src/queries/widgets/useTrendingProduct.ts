import { defaultLocale } from '@/config'
import { Locale } from '@/i18n/routing'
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

const apiUrl = process.env.NEXT_PUBLIC_API_URL

/** ISR: revalidate every 5 minutes. Tag allows on-demand revalidation via revalidateTag('trending-products'). */
export async function getTrendingProduct({
    locale,
}: {
    locale?: Locale
}): Promise<Response<WidgetsType<ProductPLP>>> {
    try {
        const widgetsResponse: Response<WidgetsType<ProductPLP>> = await fetch(
            `${apiUrl}/v1/market/trending-products?size=20&offset=0`,
            {
                headers: { 'Accept-Language': locale ?? defaultLocale },
                next: {
                    revalidate: 5 * 60,
                    tags: ['trending-products', `trending-products-${locale ?? defaultLocale}`],
                },
            }
        ).then((r) => r?.json())

        return widgetsResponse ?? ({} as Response<WidgetsType<ProductPLP>>)
    } catch (error) {
        console.error('[getTrendingProduct] Failed to fetch:', error)
        return {} as Response<WidgetsType<ProductPLP>>
    }
}
