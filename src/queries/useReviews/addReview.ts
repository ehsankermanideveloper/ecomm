import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { AddReviewBodyType, AddReviewResultType } from './type'

export default async function (
    params: AddReviewBodyType
): Promise<Response<AddReviewResultType>> {
    return await fetchWithAuth('/v1/reviews', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    }).then((r) => r.json())
}
