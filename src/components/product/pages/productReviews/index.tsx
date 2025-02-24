'use client'
import ContainerPrimary from '@/components/containers/primary'
import ContainerProduct from '@/components/containers/product'
import useReviews from '@/queries/reviews/useReviews'
import type { FC } from 'react'
import AllReviews from '../../allReviews'
import CustomerRatings from '../../customerRatings'

interface productReviewsProps {
    productId: string
    instanceId: string
}

const productReviews: FC<productReviewsProps> = ({
    productId = '',
    instanceId = '',
}) => {
    const { data } = useReviews(productId)

    if (data?.result?.length === 0)
        return (
            <ContainerPrimary className="">
                <CustomerRatings productInstanceId={instanceId} />
            </ContainerPrimary>
        )

    if (data?.result?.length ?? 0)
        return (
            <ContainerPrimary className="flex flex-row items-start justify-start">
                {/* <ContainerPrimary className="mt-10">
                <div className="flex items-center justify-between">
                    <p className="text-lg font-bold">Most relative Comments</p>
                    <Link
                        href={`${locale}/reviews/ddd`}
                        className="pointer-events-none underline underline-offset-1 opacity-30"
                        >
                        See More
                    </Link>
                </div>

                <div className="scroll-0 flex w-full flex-nowrap gap-3 overflow-x-auto py-3">
                    {data?.result?.map((item, index) => (
                        <CardProductReview
                        key={`card-review-${index}`}
                        {...item}
                        />
                    ))}
                </div>
            </ContainerPrimary> */}
                <ContainerProduct className="ms-0 mt-10 text-start">
                    <CustomerRatings productInstanceId={instanceId} />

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

export default productReviews
