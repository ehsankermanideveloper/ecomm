import { useQuery } from '@tanstack/react-query'
import { Response } from '../types'
import getReviewsWithDetail from './getReviewsWithDetail'

export type TReviewsWithDetailResult = {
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
    likeCount: number
    dislikeCount: number
    userReaction: null | 'like' | 'dislike'
    createdDate: string
    fieldsValue: {
        id: string
        value: string
        type: string
        optionId: string
        fieldId: string
        name: string
        fieldName: string
        fieldType: string
        affectPrice: boolean
    }[]
    orderInfo: {
        storeId: string
        storeName: string
    }[]
}

export default function useReviewsWithDetails(slug?: string) {
    return useQuery({
        enabled: !!slug,
        queryKey: ['reviews-with-detail'],
        queryFn: async (): Promise<Response<TReviewsWithDetailResult[]>> =>
            await getReviewsWithDetail(slug),
    })
}
