import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { ResultPLP } from '../productList/getProductList'
import { Response } from '../types'

type Props = { q: string; offset?: number; size?: string }

export const searchProduct = async ({
    q,
    offset,
    size,
}: Props): Promise<Response<ResultPLP>> => {
    return fetchWithAuth(
        `/search/global?offset=${offset ?? 0}&size=${size ?? 20}&${q}`,
        {}
    ).then((r) => r.json())
}
export const searchByUrlApi = async ({
    offset,
    q,
    size,
    url,
}: {
    url: string
    q: string
    offset: number
    size?: string
}): Promise<Response<ResultPLP>> => {
    const response = await fetchWithAuth(
        `${url}?offset=${offset ?? 0}&size=${size ?? 20}&${q}`
    )
    return response.json()
}
