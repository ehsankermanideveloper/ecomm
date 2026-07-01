import { defaultLocale } from '@/config'
import type { ProductPLP } from '../productList/getProductList'
import type { Response } from '../types'

export type RelatedProductSSRProps = {
    categorySlug?: string
    productId?: string
    locale?: string
    onlySimilar?: boolean
}

export type RelatedProductSSRResult = {
    data: ProductPLP[]
    title: string
    description: string
    typeName: string
    viewAll: {
        exist: boolean
        url: string
    }
}

export async function getRelatedProductSSR({
    categorySlug,
    productId,
    onlySimilar = false,
    locale,
}: RelatedProductSSRProps): Promise<
    Response<RelatedProductSSRResult> | undefined
> {
    if (!categorySlug || !productId) return undefined

    const apiBase = process.env.NEXT_PUBLIC_API_URL
    const headers = new Headers()
    headers.set('Accept-Language', locale ?? defaultLocale)

    try {
        const res = await fetch(
            `${apiBase}/v1/market/related-products/by-category/${categorySlug}?productId=${productId}&onlySimilar=${onlySimilar}`,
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
