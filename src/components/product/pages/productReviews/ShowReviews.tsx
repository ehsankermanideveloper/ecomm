import { FC, useState } from 'react'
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

const result: TReviewsWithDetailResult[] = [
    {
        id: '2d483ef1-1927-4773-8afc-088153140a56',
        title: 'سبیشسیبشسیب',
        content: 'یسبشسیبشسیبسشیب',
        rating: '3',
        positivePoints: ['شسبسشیب', 'سیبسشیب', 'سیشبسیب'],
        negativePoints: ['سشیبسشیب', 'سشیبسشیبسیشب', 'شسیبسشیب'],
        tags: [],
        isVerifiedPurchase: true,
        user: {
            firstName: 'سعید',
            lastName: 'خلیل ابادی',
        },
        galleries: [
            {
                id: '63d3fcae-d083-4273-8ac1-6655effef4a6',
                file: {
                    mimeType: 'image/webp',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/11/10/62808966-19a6-4010-8933-1cf1a14f1433.webp',
                    type: 'IMAGE',
                },
            },
        ],
        likeCount: 0,
        dislikeCount: 0,
        userReaction: null,
        createdDate: '',
        fieldsValue: [],
        orderInfo: [{ storeId: 'jsgbdhg', storeName: 'gsd' }],
    },
    {
        id: '2d483ef1-1927-4773-8afc-088153140a42',
        title: 'سبیشسیبشسیب',
        content: 'یسبشسیبشسیبسشیب',
        rating: '3',
        positivePoints: ['شسبسشیب', 'سیبسشیب', 'سیشبسیب'],
        negativePoints: ['سشیبسشیب', 'سشیبسشیبسیشب', 'شسیبسشیب'],
        tags: [],
        isVerifiedPurchase: true,
        user: {
            firstName: 'سعید',
            lastName: 'خلیل ابادی',
        },
        galleries: [
            {
                id: '63d3fcae-d083-4273-8ac1-6655effef4a6',
                file: {
                    mimeType: 'image/webp',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/11/10/62808966-19a6-4010-8933-1cf1a14f1433.webp',
                    type: 'IMAGE',
                },
            },
        ],
        likeCount: 0,
        dislikeCount: 0,
        userReaction: null,
        createdDate: '',
        fieldsValue: [],
        orderInfo: [{ storeId: 'jsgbdhg', storeName: 'gsd' }],
    },
    {
        id: '2d483ef1-1927-4773-8afc-088153140a74',
        title: 'سبیشسیبشسیب',
        content: 'یسبشسیبشسیبسشیب',
        rating: '3',
        positivePoints: ['شسبسشیب', 'سیبسشیب', 'سیشبسیب'],
        negativePoints: ['سشیبسشیب', 'سشیبسشیبسیشب', 'شسیبسشیب'],
        tags: [],
        isVerifiedPurchase: true,
        user: {
            firstName: 'سعید',
            lastName: 'خلیل ابادی',
        },
        galleries: [
            {
                id: '63d3fcae-d083-4273-8ac1-6655effef4a6',
                file: {
                    mimeType: 'image/webp',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/11/10/62808966-19a6-4010-8933-1cf1a14f1433.webp',
                    type: 'IMAGE',
                },
            },
        ],
        likeCount: 1,
        dislikeCount: 5,
        userReaction: null,
        createdDate: '',
        fieldsValue: [],
        orderInfo: [{ storeId: 'jsgbdhg', storeName: 'gsd' }],
    },
    {
        id: '2d483ef1-1927-4773-8afc-088153140a69',
        title: 'سبیشسیبشسیب',
        content: 'یسبشسیبشسیبسشیب',
        rating: '3',
        positivePoints: ['شسبسشیب', 'سیبسشیب', 'سیشبسیب'],
        negativePoints: ['سشیبسشیب', 'سشیبسشیبسیشب', 'شسیبسشیب'],
        tags: [],
        isVerifiedPurchase: true,
        user: {
            firstName: 'سعید',
            lastName: 'خلیل ابادی',
        },
        galleries: [
            {
                id: '63d3fcae-d083-4273-8ac1-6655effef4a6',
                file: {
                    mimeType: 'image/webp',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/11/10/62808966-19a6-4010-8933-1cf1a14f1433.webp',
                    type: 'IMAGE',
                },
            },
        ],
        likeCount: 2,
        dislikeCount: 3,
        userReaction: null,
        createdDate: '',
        fieldsValue: [],
        orderInfo: [{ storeId: 'jsgbdhg', storeName: 'gsd' }],
    },
    {
        id: '2d483ef1-1927-4773-8afc-088153140a52',
        title: 'سبیشسیبشسیب',
        content: 'یسبشسیبشسیبسشیب',
        rating: '3',
        positivePoints: ['شسبسشیب', 'سیبسشیب', 'سیشبسیب'],
        negativePoints: ['سشیبسشیب', 'سشیبسشیبسیشب', 'شسیبسشیب'],
        tags: [],
        isVerifiedPurchase: true,
        user: {
            firstName: 'سعید',
            lastName: 'خلیل ابادی',
        },
        galleries: [
            {
                id: '63d3fcae-d083-4273-8ac1-6655effef4a6',
                file: {
                    mimeType: 'image/webp',
                    link: 'https://api.4sough.info/api/v1/storages/public/?fileKey=markets/2025/11/10/62808966-19a6-4010-8933-1cf1a14f1433.webp',
                    type: 'IMAGE',
                },
            },
        ],
        likeCount: 0,
        dislikeCount: 0,
        userReaction: null,
        createdDate: '',
        fieldsValue: [],
        orderInfo: [{ storeId: 'jsgbdhg', storeName: 'gsd' }],
    },
]

const ShowReviews: FC<IProps> = ({reviews}) => {
    const t = useTranslations()

    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <Accordion
            type="single"
            collapsible
            onValueChange={(val) => setIsOpen(!!val)}
        >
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
