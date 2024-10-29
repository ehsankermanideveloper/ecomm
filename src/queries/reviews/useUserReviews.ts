import { useQuery } from '@tanstack/react-query'
import getUserReviewsFetch from './getUserReviewsFetch'

export type UserReviewsResultType = {
    id?: string
    createdAt?: string
    updatedAt?: string
    title?: string
    content?: string
    rating?: string
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    status?: 1 | 0
    isVerifiedPurchase?: boolean
    isAnonymous?: boolean
    product?: {
        id: string
        modelName: string
        galleries: {
            id: string
            file: {
                mimeType: 'image/jpeg'
                link: string
                type: 'IMAGE'
            }
        }[]
    }
    productInstance?: {
        id: string
        title: string
    }
    galleries?: {
        id: string
        file: {
            mimeType: 'image/png'
            link: string
            type: 'IMAGE'
        }
    }[]
}

export default function useUserReviews() {
    return useQuery({
        queryKey: ['user-reviews'],
        queryFn: getUserReviewsFetch,
    })
}
