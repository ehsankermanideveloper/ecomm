'use client'
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import useReviews from '@/queries/reviews/useReviews'
import type { FC } from 'react'
import AllReviews from '../../allReviews'
import CustomerRatings from '../../customerRatings'
import { cn } from '@/lib/utils'

interface ProductReviewsProps {
    productInstanceSlug: string
    className?: string
}

const ProductReviews: FC<ProductReviewsProps> = ({
    productInstanceSlug,
    className,
}) => {
    const { data } = useReviews(productInstanceSlug)

    if (data?.result?.length === 0)
        return (
            <ContainerPrimary className={cn('', className)}>
                <CustomerRatings productInstanceId={productInstanceSlug} />
            </ContainerPrimary>
        )

    if (data?.result?.length)
        return (
            <ContainerPrimary
                className={cn(
                    'flex flex-row items-start justify-start bg-red-400',
                    className
                )}
            >
                <ContainerProduct className="ms-0 pt-3 text-start">
                    <CustomerRatings productInstanceId={productInstanceSlug} />

                    {(data?.result?.length ?? 0) > 0 && (
                        <>
                            <hr className="mt-10 hidden border-t-2 lg:block" />

                            <div className="flex flex-col gap-10">
                                {/* {false && <CarouselProductCustomerImages />} */}

                                {/* {false && <CompareReviews />} */}

                                <AllReviews />
                            </div>
                        </>
                    )}
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews
