import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export default async () => {
    return await fetchWithAuth('/wishlists/items', {
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())
}
