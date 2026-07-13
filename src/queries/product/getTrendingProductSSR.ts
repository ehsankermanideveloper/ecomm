import { defaultLocale } from '@/config'
import type { ProductPLP } from '../productList/getProductList'
import type { Response } from '../types'

export type TrendingProductSSRProps = {
    categoryId?: string
    locale?: string
    offset?: number
    size?: number
}

export type TrendingProductSSRResult = {
    data: ProductPLP[]
    title: string
    description: string
    typeName: string
    viewAll: {
        exist: boolean
        url: string
    }
}

export async function getTrendingProductSSR({
    categoryId,
    locale,
    offset = 0,
    size = 20,
}: TrendingProductSSRProps): Promise<
    Response<TrendingProductSSRResult> | undefined
> {
    if (!categoryId) return undefined

    const apiBase = process.env.NEXT_PUBLIC_API_URL
    const headers = new Headers()
    headers.set('Accept-Language', locale ?? defaultLocale)

    try {
        const res = await fetch(
            `${apiBase}/v1/market/trending-products?offset=${offset}&size=${size}&categoryId=${categoryId}`,
            {
                headers,
                next: { revalidate: 2 * 60 },
            }
        )

        if (!res.ok) return undefined

        const contentType = res.headers.get('content-type')
        if (!contentType?.includes('application/json')) return undefined

        return res.json()
    } catch {
        return undefined
    }
}
