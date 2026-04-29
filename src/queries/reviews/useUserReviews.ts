import { keepPreviousData, useQuery } from '@tanstack/react-query'
import getUserReviewsFetch from './getUserReviewsFetch'

type ReviewProductPriceCurrency = {
    symbol?: string
    name?: string
}

type ReviewProductPriceItem = {
    value?: number
    currency?: ReviewProductPriceCurrency
}

type ReviewProductPrice = {
    min?: ReviewProductPriceItem | null
    max?: ReviewProductPriceItem | null
    fixed?: ReviewProductPriceItem | null
}

type ReviewGalleryFile = {
    mimeType?: string
    link?: string
    url?: string
    type?: 'IMAGE' | 'VIDEO'
}

type ReviewGallery = {
    id?: string
    file?: ReviewGalleryFile
    /** در برخی پاسخ‌های API لینک مستقیم روی آیتم گالری است */
    link?: string
    url?: string
}

type ReviewProduct = {
    id?: string
    name?: string
    code: string
    modelName?: string
    galleries?: ReviewGallery[]
    price?: ReviewProductPrice
}

type ReviewProductInstance = {
    id?: string
    name?: string
    title?: string
    slug?: string
    uniqueSlug?: string
    fieldsValue?: Array<{
        id?: string
        type?: 'select' | 'color' | 'multi_select' | 'text'
        field?: {
            id?: string
            name?: string
            type?: string
            fieldName?: string
            affectPrice?: boolean
        }
        value?: string
        option?: {
            id?: string
            name?: string
            value?: string
            priority?: number
        }
        fieldId?: string
        optionId?: string
    }>
}

type ReviewStore = {
    name?: string
    slug?: string
}

type ReviewOrderItem = {
    qty?: number
    totalPrice?: ReviewProductPrice | null
}

export enum Variant {
    "Warning" = "warning",
    "Error" = "error",
    "success" = "success",
    "danger" = "danger",
    "Default" = "default",
    "Secondary" = "secondary",
    "outline" = "outline",
    "primary" = "primary",
  }

/**
 * Single review item from GET /v1/reviews (my reviews list).
 * Matches actual API response schema.
 */
export type UserReviewsResultType = {
    id?: string
    createdAt?: string
    updatedAt?: string
    title?: string | null
    content?: string
    rating?: string
    positivePoints?: string[]
    negativePoints?: string[]
    tags?: string[]
    status?: 0 | 1
    isVerifiedPurchase?: boolean
    isAnonymous?: boolean
    orderItemId?: string | null
    galleries?: ReviewGallery[]
    store?: ReviewStore | null
    productInstance?: ReviewProductInstance | null
    product?: ReviewProduct | null
    orderItem?: ReviewOrderItem | null
    statusMetadata?: {
        title: string
        value: number
        variant: Variant
    }
}

type UseUserReviewsParams = {
    page?: number
    size?: number
    search?: string
}

export default function useUserReviews(params?: UseUserReviewsParams) {
    const page = params?.page ?? 1
    const size = params?.size ?? 10
    const search = params?.search?.trim() ?? ''
    const offset = (page - 1) * size

    return useQuery({
        queryKey: ['user-reviews', offset, size, search],
        queryFn: () => getUserReviewsFetch({ offset, size, search }),
        placeholderData: keepPreviousData,
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: 'always',
    })
}
