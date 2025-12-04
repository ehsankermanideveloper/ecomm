import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async ({
    productInstanceSlug,
    offset = 0,
    size = 50,
}: {
    productInstanceSlug?: string
    offset?: number
    size?: number
}) => {
    return await fetchWithAuth(
        `/v1/reviews/customer-images/${productInstanceSlug}?offset=${offset}&size=${size}`
    ).then((r) => r.json())
}
