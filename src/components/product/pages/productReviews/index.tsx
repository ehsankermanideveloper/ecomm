'use client'

import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import type { FC } from 'react'
import CustomerRatings from '../../customerRatings'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import ShowReviews from './ShowReviews'
import useReviewsWithDetails from '@/queries/reviews/useReviewsWithDetails'
import CustomerImages from './CustomerImages'
import useCustomersImages from '@/queries/reviews/useCustomersImages'

interface ProductReviewsProps {
    productInstanceSlug: string
    className?: string
}

const testResult = [
    {
        reviewId: '94b1ddb7-cf8c-4c00-9787-54c4be3b9bf6',
        files: [
            {
                id: '23171d1a-ac97-4e84-a493-9b040351c6ee',
                type: 'IMAGE',
                link: 'https://api.4sough.xyz/api/v1/storages/public/?fileKey=markets/2025/8/10/2d308fbe-9d92-4d4d-aba4-ed05380a10d7.png',
                mimeType: 'image/png',
            },
        ],
    },
    {
        reviewId: '94b1ddb7-cf8c-4c00-9745-54c1be3b9bf6',
        files: [
            {
                id: '23171d1a-ac97-4e84-a49d-9b040351c61e',
                type: 'IMAGE',
                link: 'https://api.4sough.xyz/api/v1/storages/public/?fileKey=markets/2025/8/10/2d308fbe-9d92-4d4d-aba4-ed05380a10d7.png',
                mimeType: 'image/png',
            },
        ],
    },
    {
        reviewId: '94b1dab7-cf8c-4c00-9745-54c1be3b9bf6',
        files: [
            {
                id: '23171d2a-ac97-4e84-a49d-9b040351c61e',
                type: 'IMAGE',
                link: 'https://api.4sough.xyz/api/v1/storages/public/?fileKey=markets/2025/8/10/2d308fbe-9d92-4d4d-aba4-ed05380a10d7.png',
                mimeType: 'image/png',
            },
        ],
    },
]

const ProductReviews: FC<ProductReviewsProps> = ({
    productInstanceSlug,
    className,
}) => {
    const { data: reviewsData } = useReviewsWithDetails(productInstanceSlug)
    const { data: customersImagesData } =
        useCustomersImages(productInstanceSlug)

    if (reviewsData?.result?.length === 0)
        return (
            <ContainerPrimary className={cn('', className)}>
                <CustomerRatings productInstanceId={productInstanceSlug} />
            </ContainerPrimary>
        )

    if (reviewsData?.result?.length)
        return (
            <ContainerPrimary
                className={cn(
                    'flex flex-row items-start justify-start',
                    className
                )}
            >
                <ContainerProduct className="flex flex-col gap-8 px-0">
                    <CustomerRatings productInstanceId={productInstanceSlug} />
                    <Separator />

                    <CustomerImages customerFiles={testResult} />
                    <Separator />

                    <ShowReviews reviews={reviewsData?.result} />
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews
