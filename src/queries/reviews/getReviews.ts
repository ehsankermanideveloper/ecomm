import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (productInstanceSlug: string) => {
    return await fetchWithAuth(
        `/reviews/by-product/${productInstanceSlug}`
    ).then((r) => r.json())
}
