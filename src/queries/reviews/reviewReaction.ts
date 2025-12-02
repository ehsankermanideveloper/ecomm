import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type TReviewReaction = {
    reviewId: string
    type: 'like' | 'dislike'
}

export type TReviewReactionResult = {
    likeCount: number
    dislikeCount: number
    userReaction: 'like' | 'dislike' | null
}

export default async function (
    params: TReviewReaction
): Promise<Response<TReviewReactionResult>> {
    return await fetchWithAuth('/v1/reviews/reaction', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    }).then((r) => r.json())
}
