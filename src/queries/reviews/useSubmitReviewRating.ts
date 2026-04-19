import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import type { Response } from '../types'

export type SubmitReviewRatingParams = {
    productId: string | null
    orderItemId: string
    rating: number
}

async function submitReviewRating(
    params: SubmitReviewRatingParams
): Promise<Response<null>> {
    const res = await fetchWithAuth('/v1/reviews/rating', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    })
    return res.json()
}

export default function useSubmitReviewRating(
    options?: UseMutationOptions<
        Response<null>,
        Error,
        SubmitReviewRatingParams
    >
) {
    return useMutation({
        mutationKey: ['review-rating'],
        mutationFn: submitReviewRating,
        ...options,
    })
}
