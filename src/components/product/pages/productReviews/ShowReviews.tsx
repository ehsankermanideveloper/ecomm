import { FC } from 'react'
import { useTranslations } from 'next-intl'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion'
import ReviewItem from './ReviewItem'
import { openReviewsCount } from '@/const/product'
import { TReviewsWithDetailResult } from '@/queries/reviews/useReviewsWithDetails'

interface IProps {
    reviews: TReviewsWithDetailResult[]
}

const ShowReviews: FC<IProps> = ({ reviews }) => {
    const t = useTranslations()

    return (
        <Accordion type="single" collapsible>
            <AccordionItem value="reviews" className="border-0">
                <ul className="flex w-full flex-col gap-6">
                    {reviews.slice(0, openReviewsCount).map((review) => (
                        <ReviewItem key={review.id} review={review} />
                    ))}
                </ul>

                {reviews?.length > openReviewsCount && (
                    <div className="flex flex-col">
                        <AccordionContent aria-label="reviews">
                            <ul className="flex w-full flex-col gap-6">
                                {reviews
                                    ?.slice(openReviewsCount)
                                    ?.map((review) => (
                                        <ReviewItem
                                            key={review.id}
                                            review={review}
                                        />
                                    ))}
                            </ul>
                        </AccordionContent>

                        <AccordionTrigger className="mx-auto mt-6 flex-none gap-2 text-base font-semibold text-primary-600 hover:no-underline">
                            {t('show-all-reviews')} ({reviews.length})
                        </AccordionTrigger>
                    </div>
                )}
            </AccordionItem>
        </Accordion>
    )
}

export default ShowReviews
