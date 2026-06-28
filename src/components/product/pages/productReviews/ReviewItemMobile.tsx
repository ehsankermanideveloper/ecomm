import { FC } from 'react'
import { useTranslations } from 'next-intl'
import { User } from 'iconsax-react'
import Image from 'next/image'

import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import LikeDislike from './LikeDislike'
import ShowDateAndTime from '@/components/ShowDateAndTime'
import { Rating } from '@/components/ui/rating'

interface IProps {
    review: TReviewsWithDetailResult
    onImageClick: (images: string[], index: number) => void
}

const ReviewItemMobile: FC<IProps> = ({ review, onImageClick }) => {
    const t = useTranslations()
    const reviewTitleId = `mobile-review-title-${review.id ?? 'mobile'}`
    const reviewImages =
        review.galleries
            ?.map((gallery) => gallery?.file?.link)
            .filter((img): img is string => Boolean(img)) ?? []

    return (
        <article
            aria-labelledby={reviewTitleId}
            className="review flex flex-col gap-4 border-b border-grayscale-200 pb-5 last:border-none md:hidden"
        >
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
                <h3
                    id={reviewTitleId}
                    className="text-base font-semibold text-grayscale-950"
                >
                    {review.title}
                </h3>
                <span className="text-sm font-normal text-grayscale-700">
                    {review.content}
                </span>
            </div>

            {reviewImages.length > 0 && (
                <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        {reviewImages.map((src, i) => (
                            <div
                                key={`${review.id}-mobile-image-${i}`}
                                className="relative flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-grayscale-200 bg-grayscale-200 p-2"
                                onClick={() => onImageClick(reviewImages, i)}
                            >
                                <Image
                                    loading="lazy"
                                    src={src}
                                    width={48}
                                    height={48}
                                    alt=""
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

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
        </article>
    )
}

export default ReviewItemMobile
