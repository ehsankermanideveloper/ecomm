'use client'
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import useReviews from '@/queries/reviews/useReviews'
import type { FC } from 'react'
import AllReviews from '../../allReviews'
import CustomerRatings from '../../customerRatings'

interface ProductReviewsProps {
  
    productInstanceSlug: string
}

const ProductReviews: FC<ProductReviewsProps> = ({
   productInstanceSlug
}) => {
    const { data } = useReviews(productInstanceSlug)



    if (data?.result?.length === 0)
        return (
            <ContainerPrimary className="">
                <CustomerRatings productInstanceId={productInstanceSlug} />
            </ContainerPrimary>
        )

    if (data?.result?.length ?? 0)
        return (
            <ContainerPrimary className="flex flex-row items-start justify-start">
                <ContainerProduct className="ms-0 mt-10 pt-3 text-start">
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
