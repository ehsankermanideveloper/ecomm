import { FC } from 'react'
import { useTranslations } from 'next-intl'
import ReviewItem from './ReviewItem'
import { openReviewsCount } from '@/const/product'
import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'

interface IProps {
    reviews: TReviewsWithDetailResult[]
}

const ShowReviews: FC<IProps> = ({ reviews }) => {
    const t = useTranslations()

    return (
        <ul className="flex w-full flex-col gap-6">
            {reviews.slice(0, openReviewsCount).map((review) => (
                <ReviewItem key={review.id} review={review} />
            ))}

            {reviews?.length > openReviewsCount && (
                <button className="mx-auto mt-6 flex-none gap-2 text-base font-semibold text-primary-600 hover:no-underline">
                    {t('show-all-reviews')} ({reviews.length})
                </button>
            )}
        </ul>
    )
}

export default ShowReviews
