import { useQuery } from '@tanstack/react-query'
import getReviews from './getReviews'
import { Response } from '../types'

export type ReviewsResultType = {
    id?: string
    title?: string
    content?: string
    rating?: string
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    isVerifiedPurchase?: boolean
    user?: {
        firstName: string
        lastName: string
    }
    galleries?: {
        id: string
        file: {
            mimeType: string
            link: string
            type: 'IMAGE' | 'VIDEO'
        }
    }[]
    reply?: any
    likeCount?: number
    dislikeCount?: number
    userReaction?: null | 'like' | 'dislike'
}

export default function useReviews(slug?: string) {
    return useQuery({
        enabled: !!slug,
        queryKey: ['reviews'],
        queryFn: async (): Promise<Response<ReviewsResultType[]>> =>
            await getReviews(slug),
    })
}
