import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { SearchGlobalResultType } from './type'

export default async ({
    q,
    offset = 0,
    size = 100,
}: {
    q?: string
    offset?: number
    size?: number
}): Promise<Response<SearchGlobalResultType>> => {
    return fetchWithAuth(
        `/v1/search/global?offset=${offset ?? 0}&size=${size ?? 20}&${q}`,
        {}
    ).then((r) => r.json())
}
