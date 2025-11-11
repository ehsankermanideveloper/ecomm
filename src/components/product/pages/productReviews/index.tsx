'use client'
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import useReviews from '@/queries/reviews/useReviews'
import type { FC } from 'react'
import AllReviews from '../../allReviews'
import CustomerRatings from '../../customerRatings'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import ShowReviews from './ShowReviews'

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
                    'flex flex-row items-start justify-start',
                    className
                )}
            >
                <ContainerProduct className="flex flex-col gap-8 px-0">
                    <CustomerRatings productInstanceId={productInstanceSlug} />

                    <Separator />

                    <ShowReviews />
                    {/* {data?.result?.length > 0 && <ShowReviews />} */}
                </ContainerProduct>
            </ContainerPrimary>
        )
}

export default ProductReviews
