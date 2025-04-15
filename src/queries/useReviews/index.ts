import { useMutation, useQuery } from '@tanstack/react-query'
import addReview from './addReview'
import getAllReviews from './getAllReviews'
import getRatingReviews from './getRatingReviews'

type Props = {
    productInstanceSlug?: string
}

export default function useReviews({ productInstanceSlug }: Props) {
    // get all reviews
    const getAll = useQuery({
        queryKey: ['reviews', productInstanceSlug],
        queryFn: async () => await getAllReviews(productInstanceSlug || ''),
    })

    // get rating review
    const getRatings = useQuery({
        queryKey: ['rating review', productInstanceSlug],
        queryFn: async () => await getRatingReviews(productInstanceSlug || ''),
    })

    // add a review
    const add = useMutation({
        mutationKey: ['add review'],
        mutationFn: addReview,
    })

    return {
        getAll,
        getRatings,
        add,
    }
}
