import { getSession } from '@/utils/session'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

type Props = {
    slug?: string
}

const addFavorite = async ({ slug }: Props) => {
    const { accessToken } = await getSession()
    const input = {
        type: 'favorite',
        productInstanceSlug: slug,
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
