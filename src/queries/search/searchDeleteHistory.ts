import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { SearchDeleteHistoryResultType } from './type'

export default async (
    keyword: string
): Promise<Response<SearchDeleteHistoryResultType>> => {
    return await fetchWithAuth(`/search/history?keyword=${keyword}`, {
        method: 'DELETE',
    }).then((r) => r.json())
}
