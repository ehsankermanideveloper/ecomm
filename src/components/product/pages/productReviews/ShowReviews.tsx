import { FC, Dispatch, SetStateAction } from 'react'
import { useTranslations } from 'next-intl'
import { Lightbox } from '@/components/lightbox'
import { useLightbox } from '@/components/lightbox/useLightbox'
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
    const { open, images, initialIndex, openLightbox, closeLightbox } =
        useLightbox()

    const displayedReviews = showAllReviews
        ? reviews
        : reviews.slice(0, openReviewsCount)

    return (
        <>
            <Lightbox
                open={open}
                images={images}
                initialIndex={initialIndex}
                onClose={closeLightbox}
            />
            <ul className="flex w-full flex-col gap-6">
                {displayedReviews.map((review) => (
                    <li key={review.id}>
                        <ReviewItem review={review} onImageClick={openLightbox} />
                        <ReviewItemMobile
                            review={review}
                            onImageClick={openLightbox}
                        />
                    </li>
                ))}

                {reviews?.length > openReviewsCount && !showAllReviews && (
                    <li className="flex">
                        <button
                            onClick={() => onShowAllReviewsChange(true)}
                            className="mx-auto flex-none gap-2 text-base font-semibold text-primary-600 hover:no-underline md:my-6"
                        >
                            {t('show-all-reviews')} ({reviews.length})
                        </button>
                    </li>
                )}
            </ul>
        </>
    )
}

export default ShowReviews
