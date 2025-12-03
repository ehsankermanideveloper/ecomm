import { useQuery } from '@tanstack/react-query'
import { Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'

export type TReviewsWithDetail = {
    slug?: string
    offset?: number
    size?: number
    sort?: 10 | 20
}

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
        name: string
        fieldName: string
        type: 'select' | 'color' | 'multi_select' | 'text'
        value: string
        fieldId: string
        fieldType: 'select' | 'color' | 'multi_select' | 'text'
        affectPrice: boolean
        option: {
            id: string
            name: string
            value: string
        }
    }[]
    orderInfo: {
        storeId: string
        storeName: string
    }[]
}

export const getReviewsWithDetailApi = async ({
    slug,
    offset = 0,
    size = 100,
    sort = 10,
}: TReviewsWithDetail) => {
    return fetchWithAuth(
        `/v1/reviews/with-details/by-product/${slug}?offset=${offset}&size=${size}&sort=${sort}`
    ).then((r) => r.json())
}

export default function useReviewsWithDetails(data: TReviewsWithDetail) {
    return useQuery({
        enabled: !!data.slug,
        queryKey: ['reviews-with-detail', data.slug, data.sort, data.size],
        queryFn: async (): Promise<Response<TReviewsWithDetailResult[]>> =>
            await getReviewsWithDetailApi(data),
    })
}
