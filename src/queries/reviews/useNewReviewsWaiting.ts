import { keepPreviousData, useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import type { Response, FormattedPrice } from '../types'

/** آیتم سفارش در انتظار نظر — مطابق GET /v1/reviews/order-items */
export type NewReviewWaitingItem = {
    id: string
    createdAt: string
    qty: number
    totalPrice: {
        min: number | null
        max: number | null
        fixed: {
            value: number
            currency: { symbol: string | null; name: string | null }
        }
    }
    store: { id: string; name: string; slug: string }
    review: {id?:string, rating?: string } | null
    product: {
        id: string
        name: string
        code: string
        galleries: Array<{
            id: string
            file: {
                id: string
                link: string
                type: string
                mimeType: string
            }
            priority: number
        }>
    }
    productInstance: {
        id: string
        name: string
        title: string
        slug: string
        uniqueSlug: string
        price: number
        fieldsValue?: Array<{
            field?: { name?: string }
            option?: { name?: string; value?: string }
            value?: string
        }>
        formattedPrice?: {
            min: unknown
            max: unknown
            fixed?: {
                value: number
                currency: { name: string; symbol: string }
            }
        }
    }
}

type NewReviewsWaitingResponse = Response<NewReviewWaitingItem[]>

export type UseNewReviewsWaitingParams = {
    page?: number
    size?: number
    search?: string
}

async function getNewReviewsWaiting(
    offset: number = 0,
    size: number = 10,
    search: string = ''
): Promise<NewReviewsWaitingResponse> {
    const params = new URLSearchParams({
        size: String(size),
        offset: String(offset),
    })
    if (search.trim()) {
        params.set('q', search.trim())
    }
    const res = await fetchWithAuth(
        `/v1/reviews/order-items?${params.toString()}`
    )
    return res.json()
}

export function mapNewReviewItemToPrice(
    item: NewReviewWaitingItem
): FormattedPrice | undefined {
    const fixed = item.totalPrice?.fixed
    if (!fixed) return undefined
    return {
        fixed: {
            value: fixed.value,
            currency: {
                name: fixed.currency?.name ?? '',
                symbol: fixed.currency?.symbol ?? '',
            },
        },
    }
}

export default function useNewReviewsWaiting(
    params?: UseNewReviewsWaitingParams
) {
    const page = params?.page ?? 1
    const size = params?.size ?? 10
    const search = params?.search?.trim() ?? ''
    const offset = (page - 1) * size

    const products = useQuery({
        queryKey: ['new-reviews-waiting', offset, size, search],
        queryFn: () => getNewReviewsWaiting(offset, size, search),
        placeholderData: keepPreviousData,
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: 'always',
    })
    return { products, page, size }
}
