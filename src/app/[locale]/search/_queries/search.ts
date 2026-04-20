import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || '20'

export async function fetchInitialSearch({
    q,
    locale,
    sortCityId,
}: {
    q: string
    locale: string
    sortCityId?: string
}): Promise<Response<ResultPLP> | undefined> {
    const sortCityParam = sortCityId
        ? `&sortCityId=${encodeURIComponent(sortCityId)}`
        : ''
    const search = q ? '&q=' + q : ''
    const searchUrl = `/v1/search/global?offset=0&size=${size}${sortCityParam}${search}`

    if (!search) return

    return fetch(`${apiBase}${searchUrl}`, {
        headers: {
            'Accept-Language': locale,
            'Cache-Control': 'no-cache',
        },
        ...(sortCityId ? { cache: 'no-store' } : { next: { revalidate: 600 } }),
    } as RequestInit).then((res) => res.json())
}

export const searchQueryKey = (q: string, locale: string) => ['search', locale, q]