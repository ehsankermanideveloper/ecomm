import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'
import { UserReviewsResultType } from './useUserReviews'

type GetUserReviewsFetchParams = {
    offset?: number
    size?: number
    search?: string
}

export default async function getUserReviewsFetch({
    offset = 0,
    size = 10,
    search = '',
}: GetUserReviewsFetchParams = {}): Promise<Response<UserReviewsResultType[]>> {
    const params = new URLSearchParams({
        offset: String(offset),
        size: String(size),
    })
    if (search.trim()) {
        params.set('q', search.trim())
    }

    return await fetchWithAuth(`/v1/reviews?${params.toString()}`).then((r) =>
        r.json()
    )
}
