import { useMutation, UseMutationOptions } from '@tanstack/react-query'
import reviewReaction, {
    TReviewReactionResult,
    TReviewReaction,
} from './reviewReaction'
import { Response } from '../types'

export default function useReviewReaction(
    options?: UseMutationOptions<
        Response<TReviewReactionResult>,
        Error,
        TReviewReaction
    >
) {
    return useMutation<Response<TReviewReactionResult>, Error, TReviewReaction>(
        {
            mutationKey: ['review-reaction'],
            mutationFn: reviewReaction,
            ...options,
        }
    )
}
