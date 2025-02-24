import CardProductReview from '@/components/cards/product-review'
import ContainerPrimary from '@/components/containers/primary'
import useReviews from '@/queries/reviews/useReviews'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { FC } from 'react'

interface productReviewsProps {
    productId?: string
}

const productReviews: FC<productReviewsProps> = ({ productId = '' }) => {
    const { locale } = useParams()

    const { data } = useReviews(productId)
    if (data?.result?.length ?? 0)
        return (
            <ContainerPrimary className="mt-10">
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
            </ContainerPrimary>
        )
}

export default productReviews
