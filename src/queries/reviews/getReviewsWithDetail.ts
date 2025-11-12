import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (productInstanceSlug?: string) => {
    return await fetchWithAuth(
        `/v1/reviews/with-details/by-product/${productInstanceSlug}`
    ).then((r) => r.json())
}
