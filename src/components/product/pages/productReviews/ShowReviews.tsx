import { FC, Fragment, Dispatch, SetStateAction } from 'react'
import { useTranslations } from 'next-intl'
import ReviewItem from './ReviewItem'
import { openReviewsCount } from '@/const/product'
import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'
import ReviewItemMobile from './ReviewItemMobile'

interface IProps {
    reviews: TReviewsWithDetailResult[]
    showAllReviews: boolean
    onShowAllReviewsChange: Dispatch<SetStateAction<boolean>>
}

const ShowReviews: FC<IProps> = ({
    reviews,
    showAllReviews,
    onShowAllReviewsChange,
}) => {
    const t = useTranslations()

    const displayedReviews = showAllReviews
        ? reviews
        : reviews.slice(0, openReviewsCount)

    return (
        <ul className="flex w-full flex-col gap-6">
            {displayedReviews.map((review) => (
                <Fragment key={review.id}>
                    <ReviewItem review={review} />
                    <ReviewItemMobile review={review} />
                </Fragment>
            ))}

            {reviews?.length > openReviewsCount && !showAllReviews && (
                <button
                    onClick={() => onShowAllReviewsChange(true)}
                    className="mx-auto flex-none gap-2 text-base font-semibold text-primary-600 hover:no-underline md:my-6"
                >
                    {t('show-all-reviews')} ({reviews.length})
                </button>
            )}
        </ul>
    )
}

export default ShowReviews
