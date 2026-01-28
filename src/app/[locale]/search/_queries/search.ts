import { ResultPLP } from '@/queries/productList/getProductList'
import { Response } from '@/queries/types'

const apiBase = process.env.NEXT_PUBLIC_API_URL
const size = process.env.NEXT_PUBLIC_PRODUCT_LIST_SIZE || '20'

export async function fetchInitialSearch({
    q,
    locale,
}: {
    q: string
    locale: string
}): Promise<Response<ResultPLP> | undefined> {
    const search = q ? '&q=' + q : ''
    const searchUrl = `/v1/search/global?offset=0&size=${size}${search}`

    if (!search) return

    return fetch(`${apiBase}${searchUrl}`, {
        headers: {
            'Accept-Language': locale,
            'Cache-Control': 'no-cache',
        },
        next: { revalidate: 600 },
    }).then((res) => res.json())
}

export const searchQueryKey = (q: string, locale: string) => ['search', locale, q]