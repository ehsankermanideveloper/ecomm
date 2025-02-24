
import getReviewsRating from '@/queries/reviews/getReviewsRating'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

type Result = {
    avg: number
    total: number
    ratings: {
        rate: number
        count: number
        percent: number
    }[]
}

type Data = {
    success?: boolean
    result?: Result
}

export default function useReviewRating(productInstanceSlug?: string): Data {
    const { slug } = useParams()

    const [result, setResult] = useState<Result>()
    const [success, setSuccess] = useState<boolean>()

    const { data } = useQuery({
        queryKey: ['get-reviews-rating', productInstanceSlug ?? slug[1]],
        queryFn: async () =>
            await getReviewsRating(productInstanceSlug ?? slug[1]),
    })

    useEffect(() => {
        setResult(data?.result)
        setSuccess(data?.success)
    }, [data])

    return { result, success }
}
