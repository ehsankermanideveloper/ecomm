import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ProductWaiting = {
    createdAt: string
    productInstance: {
        id: string
        title: string
        name:string
        code:string
        slug: string
        reviews: []
        store: {
            id: string
            name: string
        }
    }
    product: {
        id: string
        galleries: [
            {
                id: string
                file: {
                    mimeType: string
                    link: string
                }
            },
            {
                id: string
                file: {
                    mimeType: string
                    link: string
                }
            },
        ]
    }
}

export type UseReviewWaitingParams = {
    page?: number
    size?: number
}

async function getWaitingReviewProducts(
    page: number = 1,
    size: number = 10
): Promise<Response<ProductWaiting[]>> {
    const offset = (page - 1) * size
    const params = new URLSearchParams({
        page: String(page),
        offset: String(offset),
        size: String(size),
    })
    const res = await fetchWithAuth(
        `/v1/orders/items/waiting-review?${params.toString()}`
    )
    return res.json()
}

const useReviewWaiting = (params?: UseReviewWaitingParams) => {
    const page = params?.page ?? 1
    const size = params?.size ?? 10

    const products = useQuery({
        queryKey: ['waitingReviewProducts', page, size],
        queryFn: () => getWaitingReviewProducts(page, size),
    })
    return { products, page, size }
}
export default useReviewWaiting
