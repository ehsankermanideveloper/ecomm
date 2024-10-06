import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (keyword: string) => {
    return await fetchWithAuth(`/search/history?keyword=${keyword}`, {
        method: 'DELETE',
    }).then((r) => r.json())
}
