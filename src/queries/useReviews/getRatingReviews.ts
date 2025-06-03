import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { RatingReviewResultType } from './type'

const getRatingReviews = async (
    productInstanceSlug: string
): Promise<Response<RatingReviewResultType>> => {
    return await fetchWithAuth(
        `/v1/reviews/rating/${productInstanceSlug}`
    ).then((r) => r.json())
}

export default getRatingReviews
