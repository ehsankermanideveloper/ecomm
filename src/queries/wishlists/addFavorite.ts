import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = {
    productId?: string
    productInstanceSlug?: string
    productInstanceId?: string
}

const addFavorite = async ({
    productInstanceId,
    productId,
    productInstanceSlug,
}: Props) => {
    const { accessToken } = await getSession()
    const input = {
        type: 'favorite',
        productInstanceId,
        productId,
        productInstanceSlug,
    }

    return (
        accessToken &&
        (await fetchWithAuth('/v1/wishlists/items', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(input),
        }).then((r) => r.json()))
    )
}
export default addFavorite
