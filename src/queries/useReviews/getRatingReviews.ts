import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { RatingReviewResultType } from './type'

export default async (
    productInstanceSlug: string
): Promise<Response<RatingReviewResultType>> => {
    return await fetchWithAuth(`/v1/reviews/rating/${productInstanceSlug}`).then(
        (r) => r.json()
    )
}
