import getReviewsRating from '@/queries/reviews/getReviewsRating'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'

type Data = {
    success: boolean
    result: {
        avg: number
        total: number
        ratings: {
            rate: number
            count: number
            percent: number
        }[]
    }
}

export default function useReviewRating(productInstanceSlug?: string): Data {
    const { slug } = useParams()

    const { data } = useQuery({
        queryKey: ['get-reviews-rating'],
        queryFn: async () =>
            await getReviewsRating(productInstanceSlug ?? slug[1]),
    })

    return data
}
