import { useMutation } from '@tanstack/react-query'
import updateReviewFetch from './updateReviewFetch'

export default function useReviewUpdate() {
    return useMutation({
        mutationKey: ['review-update'],
        mutationFn: updateReviewFetch,
    })
}
