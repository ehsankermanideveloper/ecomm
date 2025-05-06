import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { UserReviewsResultType } from './useUserReviews'

export default async function getUserReviewsFetch(): Promise<
    Response<UserReviewsResultType[]>
> {
    return await fetchWithAuth(`/v1/reviews`).then((r) => r.json())
}
