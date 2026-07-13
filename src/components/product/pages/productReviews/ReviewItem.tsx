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

const ReviewItem: FC<IProps> = ({ review, onImageClick }) => {
    const t = useTranslations()
    const reviewTitleId = `review-title-${review.id}`
    const reviewImages =
        review.galleries
            ?.map((gallery) => gallery?.file?.link)
            .filter((img): img is string => Boolean(img)) ?? []

    return (
        <article
            aria-labelledby={reviewTitleId}
            className="review flex flex-col gap-4 border-b border-grayscale-200 pb-5 last:border-none md:flex-row md:gap-16 md:pb-6"
        >
            {/* Mobile: rating + date row */}
            <div className="flex w-full items-center justify-between md:hidden">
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

            {/* Desktop: left sidebar */}
            <div className="hidden w-[200px] min-w-[200px] flex-col gap-6 md:flex">
                <span className="text-xs font-semibold text-grayscale-700">
                    <ShowDateAndTime date={review.createdDate} showDate />
                </span>

                <div className="flex flex-row items-center gap-2 text-grayscale-950">
                    <User size="20" className="-mt-[2px]" />
                    {review?.user ? (
                        <span className="text-sm font-semibold">
                            {review?.user?.firstName} {review?.user?.lastName}
                        </span>
                    ) : (
                        <span className="text-sm font-semibold">
                            {t('4Sough-user')}
                        </span>
                    )}
                </div>

                {review.fieldsValue.length > 0 && (
                    <div className="flex flex-col gap-2">
                        <span className="text-sm font-semibold text-grayscale-950">
                            {t('product-detail')}
                        </span>
                        <div className="flex flex-wrap gap-x-6 gap-y-2">
                            {review.fieldsValue
                                .slice(0, 2)
                                .map(({ type, name, id, option }) => (
                                    <li
                                        className="flex items-center gap-1"
                                        key={`specification-item-${id}`}
                                    >
                                        <span className="text-sm font-normal text-grayscale-600">
                                            {name}:
                                        </span>

                                        {(type === 'select' ||
                                            type === 'text' ||
                                            type === 'multi_select') && (
                                            <span className="text-sm font-normal text-grayscale-950">
                                                {option?.name}
                                            </span>
                                        )}

                                        {type === 'color' && (
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-normal text-grayscale-950">
                                                    {option?.name}
                                                </span>
                                                <div
                                                    className="mb-1 size-4 rounded-full"
                                                    style={{
                                                        backgroundColor:
                                                            option?.value,
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </li>
                                ))}
                        </div>
                    </div>
                )}

                <div className="flex flex-col gap-2">
                    {review?.orderInfo[0]?.storeName && (
                        <span className="text-sm font-semibold text-grayscale-950">
                            {t('sold-by')}
                        </span>
                    )}
                    <span className="text-sm font-normal text-grayscale-700">
                        {review?.orderInfo[0]?.storeName}
                    </span>
                </div>
            </div>

            {/* Mobile: user row */}
            <div className="flex items-center gap-2 text-grayscale-950 md:hidden">
                <User size="20" />
                <span className="text-sm font-semibold">
                    {review?.user?.firstName} {review?.user?.lastName}
                </span>
            </div>

            {/* Main content */}
            <div className="flex flex-1 flex-col gap-4">
                {/* Desktop: rating */}
                <div className="hidden items-center gap-1 md:flex">
                    <Rating
                        value={Number(review?.rating ?? 0)}
                        max={5}
                        readOnly
                    />
                    <span className="pt-0.5 text-sm text-grayscale-950">
                        {review?.rating}
                    </span>
                </div>

                <div className="flex flex-1 flex-col gap-2">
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
                                    key={`${review.id}-image-${i}`}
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
            </div>
        </article>
    )
}

export default ReviewItem
