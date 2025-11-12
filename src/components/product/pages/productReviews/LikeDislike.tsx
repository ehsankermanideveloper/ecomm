import { FC } from 'react'
import { Dislike, Like1 } from 'iconsax-react'
import { useQueryClient } from '@tanstack/react-query'

import useReviewReaction from '@/queries/reviews/useReviewReaction'
import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import { cn } from '@/lib/utils'

interface IProps {
    likeCount: number
    dislikeCount: number
    reviewId: string
    userReaction: TReviewsWithDetailResult['userReaction']
}

const LikeDislike: FC<IProps> = ({
    likeCount,
    dislikeCount,
    reviewId,
    userReaction,
}) => {
    const queryClient = useQueryClient()

    const { mutate: reactionMutate, isPending: reactionPending } =
        useReviewReaction({
            onSuccess: (data) => {
                queryClient.setQueryData(
                    ['reviews-with-detail'],
                    (oldData: any) => {
                        if (!oldData?.result) return oldData
                        return {
                            ...oldData,
                            result: oldData.result.map(
                                (review: TReviewsWithDetailResult) =>
                                    review.id === reviewId
                                        ? { ...review, ...data.result }
                                        : review
                            ),
                        }
                    }
                )
            },
        })

    const handleLike = () => {
        reactionMutate({ reviewId, type: 'like' })
    }

    const handleDislike = () => {
        reactionMutate({ reviewId, type: 'dislike' })
    }

    return (
        <div className="flex items-center gap-4 text-sm font-semibold text-grayscale-950">
            <div className="flex items-center gap-2">
                <span>({dislikeCount})</span>
                <button onClick={handleDislike} disabled={reactionPending}>
                    <Dislike
                        size="20"
                        className={cn({
                            'text-error-500': userReaction === 'dislike',
                        })}
                    />
                </button>
            </div>

            <div className="flex items-center gap-2">
                <span>({likeCount})</span>
                <button onClick={handleLike} disabled={reactionPending}>
                    <Like1
                        size="20"
                        className={cn({
                            'text-error-500': userReaction === 'like',
                        })}
                    />
                </button>
            </div>
        </div>
    )
}

export default LikeDislike
