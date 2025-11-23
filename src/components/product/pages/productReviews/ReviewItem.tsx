import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { User } from 'iconsax-react'

import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import Star from '@/components/icons/star'
import LikeDislike from './LikeDislike'
import ShowDateAndTime from '@/components/ShowDateAndTime'

interface IProps {
    review: TReviewsWithDetailResult
}

const ReviewItem: FC<IProps> = ({ review }) => {
    const t = useTranslations()

    return (
        <div className="hidden gap-16 border-b border-grayscale-200 pb-6 md:flex">
            <div
                id="right-container"
                className="flex w-[200px] min-w-[200px] flex-col gap-6"
            >
                <span className="text-xs font-semibold text-grayscale-700">
                    <ShowDateAndTime date={review.createdDate} showDate />
                </span>

                <div className="flex items-center gap-2 text-grayscale-950">
                    <User size="20" />
                    <span className="text-sm font-semibold">
                        {review?.user?.firstName} {review?.user?.lastName}
                    </span>
                </div>

                {review.fieldsValue.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-grayscale-950">
                            {t('product-detail')}
                        </span>
                        <div className="flex flex-wrap gap-6">
                            {review.fieldsValue.map((field) => (
                                <div
                                    key={field.id}
                                    className="flex items-center gap-1"
                                >
                                    <span className="text-sm font-normal text-grayscale-600">
                                        {field.name}:
                                    </span>
                                    <span className="text-sm font-normal text-grayscale-950">
                                        {field.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-grayscale-950">
                        {t('send-with')}
                    </span>
                    <span className="text-sm font-normal text-grayscale-700">
                        {review?.orderInfo[0]?.storeName}
                    </span>
                </div>
            </div>

            <div id="left-container" className="flex flex-1 flex-col gap-4">
                <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, index) => {
                        const rating = Number(review?.rating ?? 0)
                        const fullStars = Math.floor(rating)
                        const decimal = rating % 1

                        let color = '#fff'
                        let stroke = '#C9D0D8'

                        if (index < fullStars) {
                            color = '#FFC700'
                            stroke = '#C69B08'
                        } else if (index === fullStars && decimal > 0) {
                            color = '#FFC700'
                            stroke = '#C69B08'
                        }
                        return (
                            <Star
                                key={index}
                                color={color}
                                stroke={stroke}
                                size="1rem"
                                type="outline-2"
                            />
                        )
                    })}
                    <span className="pt-0.5 text-sm text-grayscale-950">
                        {review?.rating}
                    </span>
                </div>

                <div className="flex flex-1 flex-col gap-2">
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
        </div>
    )
}

export default ReviewItem
