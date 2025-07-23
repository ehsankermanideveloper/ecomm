import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import fetchWithAuthWithoutTranslate from '../fetchWithAuth/fetchWithAuth&WithoutTranslate'
import { ResultPLP } from '../productList/getProductList'
import { Response } from '../types'

type Props = {
    query?: string
    url?: string | null
    q?: string | null
    offset: number
    size?: string
    sort?: string
    keyword?: string
}

export const searchProduct = async ({
    query,
    q,
    offset,
    size,
    sort,
    url,
    keyword,
}: Props): Promise<Response<ResultPLP>> => {
    const o = `offset=${offset ?? 0}`
    const s = `&size=${size ?? 20}`
    const k = keyword ? `&keyword=${keyword}` : ''
    const search = q ? '&q=' + q : ''
    const qu = query ? '&' + query : ''
    const sor = sort ? '&sort=' + sort : ''

    let searchUrl = `/v1/search/global?${o}${s}${qu}${search}${sor}${k}`
    if (url) searchUrl = `${url}?${o}${s}${qu}${search}${sor}${k}`

    return fetchWithAuthWithoutTranslate(searchUrl).then((r) => r.json())
}
