'use client'
import { FC } from 'react'
import { Dislike, Like1 } from 'iconsax-react'
import { useQueryClient } from '@tanstack/react-query'
import { shallowEqual, useSelector } from 'react-redux'

import useReviewReaction from '@/queries/reviews/useReviewReaction'
import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import { cn } from '@/lib/utils'
import { selectAuth } from '@/redux/auth/authSlice'
import useShowModal from '@/components/ShowModalWithRedux/useShowModal'

interface IProps {
    likeCount: number
    dislikeCount: number
    reviewId: string
    userReaction: TReviewsWithDetailResult['userReaction']
    onSuccess?: () => void
}

const LikeDislike: FC<IProps> = ({
    likeCount,
    dislikeCount,
    reviewId,
    userReaction,
    onSuccess,
}) => {
    const queryClient = useQueryClient()
    const { setModal } = useShowModal()
    const userData = useSelector(selectAuth, shallowEqual)
    const user = userData?.user
    const authStatus = userData?.status

    const { mutate: reactionMutate, isPending: reactionPending } =
        useReviewReaction({
            onSuccess: (result) => {
                if (result.result) {
                    queryClient.setQueriesData(
                        { queryKey: ['reviews-with-detail'] },
                        (oldData: any) => {
                            if (!oldData) return oldData
                            return {
                                ...oldData,
                                result: oldData.result.map((review: any) =>
                                    review.id === reviewId
                                        ? {
                                              ...review,
                                              likeCount:
                                                  result.result!.likeCount,
                                              dislikeCount:
                                                  result.result!.dislikeCount,
                                              userReaction:
                                                  result.result!.userReaction,
                                          }
                                        : review
                                ),
                            }
                        }
                    )
                    onSuccess?.()
                }
            },
        })

    const handleLike = () => {
        if (authStatus === 'succeeded' && user !== null) {
            reactionMutate({ reviewId, type: 'like' })
        } else {
            setModal('auth')
        }
    }

    const handleDislike = () => {
        if (authStatus === 'succeeded' && user !== null) {
            reactionMutate({ reviewId, type: 'dislike' })
        } else {
            setModal('auth')
        }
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
