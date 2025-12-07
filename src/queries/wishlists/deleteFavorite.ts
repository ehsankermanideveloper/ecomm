import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

const deleteFavorite = async ({slug}:{slug: string}) => {

    return await fetchWithAuth(
        `/v1/wishlists/items/${slug}`,
        {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        }
    ).then((r) => r.json())
}

export default deleteFavorite
