import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
}

export default async ({
    productInstanceId,
    productId,
    productInstanceSlug,
}: Props) => {
    const input = {
        type: 'favorite',
        productInstanceId,
        productId,
        productInstanceSlug,
    }

    return await fetchWithAuth('/wishlists/items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
    }).then((r) => r.json())
}
