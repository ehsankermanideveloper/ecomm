import getRatingReviews from '@/queries/useReviews/getRatingReviews'
import { useQuery } from '@tanstack/react-query'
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

export default function useReviewRating(productInstanceSlug: string): Data {
    const [result, setResult] = useState<Result>()
    const [success, setSuccess] = useState<boolean>()

    const { data } = useQuery({
        queryKey: ['get-reviews-rating', productInstanceSlug],
        queryFn: async () => await getRatingReviews(productInstanceSlug),
        enabled: !!productInstanceSlug,
    })

    useEffect(() => {
        setResult(data?.result)
        setSuccess(data?.success)
    }, [data])

    return { result, success }
}
