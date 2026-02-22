import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { User } from 'iconsax-react'

import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import LikeDislike from './LikeDislike'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { Rating } from '@/components/ui/rating'

interface IProps {
    review: TReviewsWithDetailResult
}

const ReviewItemMobile: FC<IProps> = ({ review }) => {
    const t = useTranslations()

    return (
        <div className="flex flex-col gap-4 border-b border-grayscale-200 pb-5 last:border-none md:hidden">
            <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-1">
                    <Rating
                        value={Number(review?.rating ?? 0)}
                        max={5}
                        readOnly
                    />
                    <span className="pt-0.5 text-sm text-grayscale-950">
                        {review?.rating}
                    </span>
                </div>

                <span className="text-xs font-semibold text-grayscale-700">
                    <ShowDateAndTime date={review.createdDate} showDate />
                </span>
            </div>

            <div className="flex items-center gap-2 text-grayscale-950">
                <User size="20" />
                <span className="text-sm font-semibold">
                    {review?.user?.firstName} {review?.user?.lastName}
                </span>
            </div>

            <div className="flex flex-col gap-2">
                <span className="text-base font-semibold text-grayscale-950">
                    {review.title}
                </span>
                <span className="text-sm font-normal text-grayscale-700">
                    {review.content}
                </span>
            </div>

            <div className="flex items-center gap-6">
                <span className="text-sm font-normal text-grayscale-700">
                    {t('is-useful')}
                </span>
                <LikeDislike
                    likeCount={review.likeCount}
                    dislikeCount={review.dislikeCount}
                    reviewId={review.id ?? ''}
                    userReaction={review.userReaction}
                />
            </div>
        </div>
    )
}

export default ReviewItemMobile
