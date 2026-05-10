import { getCustomerCityIdFromCookie } from '@/feature/customerCity'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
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
    sortCityId?: string
    discounted?: string
}

export const searchProduct = async ({
    query,
    q,
    offset,
    size,
    sort,
    url,
    keyword,
    sortCityId,
    discounted,
}: Props): Promise<Response<ResultPLP>> => {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    const sortCityParam = effectiveSortCityId
        ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}`
        : ''
    const o = `offset=${offset ?? 0}`
    const s = `&size=${size ?? 20}`
    const k = keyword ? `&keyword=${keyword}` : ''
    const search = q ? '&q=' + q : ''
    const qu = query ? '&' + query : ''
    const sor = sort ? '&sort=' + sort : ''
    const discountedParam = discounted ? '&discounted=true' : ''
    let searchUrl = `/v1/search/global?${o}${s}${sortCityParam}${qu}${search}${sor}${k}${discountedParam}`
    if (url)
        searchUrl = `${url}?${o}${s}${sortCityParam}${qu}${search}${sor}${k}${discountedParam}`

    return fetchWithAuth(searchUrl).then((r) => r.json())
}
