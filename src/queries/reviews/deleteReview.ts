import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export default async function (reviewId: string): Promise<Response<null>> {
    return await fetchWithAuth(`/v1/reviews/${reviewId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    }).then((r) => r.json())
}
