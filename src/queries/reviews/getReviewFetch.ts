import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type GetReviewResultType = {
    id: string
    title: string
    content: string
    rating: string
    positivePoints: string[]
    negativePoints: string[]
    tags: string[]
    isVerifiedPurchase: boolean
    user: {
        firstName: string
        lastName: string
    }
    galleries: {
        id: string
        priority: number
        file: {
            mimeType: 'image/jpeg'
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
}

export default async function getReviewFetch(
    reviewId: string
): Promise<Response<GetReviewResultType>> {
    return await fetchWithAuth(`/v1/reviews/${reviewId}`).then((r) => r.json())
}
