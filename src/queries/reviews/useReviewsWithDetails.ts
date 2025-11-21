import { useQuery } from '@tanstack/react-query'
import { Response } from '../types'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { openReviewsCount } from '@/const/product'

export type TReviewsWithDetail = {
    productInstanceSlug?: string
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

export const getReviewsWithDetailApi = async ({
    productInstanceSlug,
    offset = 0,
    size = openReviewsCount,
    sort = 10,
}: TReviewsWithDetail) => {
    return fetchWithAuth(
        `/v1/reviews/with-details/by-product/${productInstanceSlug}?offset=${offset}&size=${size}&sort=${sort}`
    ).then((r) => r.json())
}

export default function useReviewsWithDetails(data: TReviewsWithDetail) {
    return useQuery({
        enabled: !!data.productInstanceSlug,
        queryKey: ['reviews-with-detail', data],
        queryFn: async (): Promise<Response<TReviewsWithDetailResult[]>> =>
            await getReviewsWithDetailApi(data),
    })
}
