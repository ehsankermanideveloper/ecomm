import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { SearchAutocompleteResultType } from './type'

export default async ({
    q,
}: {
    q?: string
}): Promise<Response<SearchAutocompleteResultType>> => {
    const url = q ? `/v1/search/autocomplete?q=${q}` : `/v1/search/autocomplete`

    return fetchWithAuth(url).then((r) => r.json())
}
