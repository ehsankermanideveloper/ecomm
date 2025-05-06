import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (keyword: string) => {
    return await fetchWithAuth(`/v1/search/history?keyword=${keyword}`, {
        method: 'DELETE',
    }).then((r) => r.json())
}
