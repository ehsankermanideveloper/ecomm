import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ResultPLP } from '../productList/getProductList'
import { Response } from '../types'

type Props = {
    query?: string
    url?: string|null
    q?: string|null
    offset: number
    size?: string
    sort?: string
}

export const searchProduct = async ({
    query,
    q,
    offset,
    size,
    sort,
    url,
}: Props): Promise<Response<ResultPLP>> => {
    let searchUrl = `/search/global?offset=${offset ?? 0}&size=${size ?? 20}${query ? '&' + query : ''} ${q ? '&q=' + q : ''}${sort ? '&sort=' + sort : ''}`
    if (url)
        searchUrl = `${url}?offset=${offset ?? 0}&size=${size ?? 20}&${query ? '&' + query : ''} ${q ? '&q=' + q : ''} ${sort ? '&sort=' + sort : ''}`

    return fetchWithAuth(searchUrl).then((r) => r.json())
}
