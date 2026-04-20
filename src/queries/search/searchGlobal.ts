import { getCustomerCityIdFromCookie } from '@/feature/customerCity'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { SearchGlobalResultType } from './type'

export default async ({
    q,
    offset = 0,
    size = 100,
    sortCityId,
}: {
    q?: string
    offset?: number
    size?: number
    sortCityId?: string
}): Promise<Response<SearchGlobalResultType>> => {
    const effectiveSortCityId = sortCityId ?? getCustomerCityIdFromCookie()
    const sortCityParam = effectiveSortCityId ? `&sortCityId=${encodeURIComponent(effectiveSortCityId)}` : ''
    return fetchWithAuth(
        `/v1/search/global?offset=${offset ?? 0}&size=${size ?? 20}${sortCityParam}&${q}`,
        {}
    ).then((r) => r.json())
}
