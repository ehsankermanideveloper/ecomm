import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type CreateReviewProps = {
    title: string
    content: string
    /** Required for dashboard (orderItem) reviews; omitted for PDP product reviews. */
    rating?: number
    positivePoints: string[]
    negativePoints: string[]
    tags: string[]
    isAnonymous: boolean
    gallery: { fileId: string }[]
    productId?: string
    orderItemId?: string
}

export default async function (
    params: CreateReviewProps
): Promise<Response<null>> {
    return await fetchWithAuth('/v1/reviews', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
    }).then((r) => r.json())
}
