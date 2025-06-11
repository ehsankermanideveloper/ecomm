import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const deleteFavorite = async (productInstanceId: string) => {
    return await fetchWithAuth(
        `/v1/wishlists/items/by-instance/${productInstanceId}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    ).then((r) => r.json())
}

export default deleteFavorite
