import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async (productId: string, productInstanceSlug?: string) => {
    return await fetchWithAuth(
        `/wishlists/items/${productId}/${productInstanceSlug}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    ).then((r) => r.json())
}
