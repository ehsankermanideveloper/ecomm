import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { SearchAutocompleteResultType } from './type'

export default async ({
    q,
}: {
    q?: string
}): Promise<Response<SearchAutocompleteResultType>> => {
    const url = q ? `/search/autocomplete?q=${q}` : `/search/autocomplete`

    return fetchWithAuth(url).then((r) => r.json())
}
