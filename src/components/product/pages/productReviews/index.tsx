'use client'

import type { FC } from 'react'

import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import CustomerRatings from '../../customerRatings'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import ShowReviews from './ShowReviews'
import useReviewsWithDetails from '@/queries/reviews/useReviewsWithDetails'
import CustomerImages from './CustomerImages'
import useCustomersImages from '@/queries/reviews/useCustomersImages'
import CustomerImagesMobile from './CustomerImagesMobile'

interface ProductReviewsProps {
    productInstanceSlug: string
    className?: string
}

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
                <ContainerProduct className="flex flex-col gap-6 px-0 md:gap-8">
                    <CustomerRatings productInstanceId={productInstanceSlug} />
                    <Separator />

                    {(customersImagesData?.result ?? []).length > 0 && (
                        <>
                            <CustomerImagesMobile
                                customerFiles={
                                    customersImagesData?.result ?? []
                                }
                            />
                            <CustomerImages
                                customerFiles={
                                    customersImagesData?.result ?? []
                                }
                            />
                            <Separator />
                        </>
                    )}

                    <div className="flex items-center justify-between">
                        <span className="text-base font-semibold text-grayscale-950 md:text-xl md:font-bold">
                            نمایش ۱ تا ۳ از ۱۸۲ نظر
                        </span>
                    </div>

                    <ShowReviews reviews={reviewsData?.result} />
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews
