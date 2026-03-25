import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { UserReviewsResultType } from './useUserReviews'

type GetUserReviewsFetchParams = {
    offset?: number
    size?: number
}

export default async function getUserReviewsFetch({
    offset = 0,
    size = 10,
}: GetUserReviewsFetchParams = {}): Promise<Response<UserReviewsResultType[]>> {
    const params = new URLSearchParams({
        offset: String(offset),
        size: String(size),
    })

    return await fetchWithAuth(`/v1/reviews?${params.toString()}`).then((r) =>
        r.json()
    )
}
