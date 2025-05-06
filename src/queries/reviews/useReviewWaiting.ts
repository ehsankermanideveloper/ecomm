import { useQuery } from '@tanstack/react-query'
import fetchWithAuth from '../fetchWithAuth/fetchWithAuth'
import { Response } from '../types'

export type ProductWaiting = {
    createdAt: string
    productInstance: {
        id: string
        title: string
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
async function getWaitingReviewProducts(): Promise<Response<ProductWaiting[]>> {
    return (await fetchWithAuth('/v1/orders/items/waiting-review')).json()
}

const useReviewWaiting = () => {
    const products = useQuery({
        queryKey: ['waitingReviewProducts'],
        queryFn: getWaitingReviewProducts,
    })
    return { products }
}
export default useReviewWaiting
