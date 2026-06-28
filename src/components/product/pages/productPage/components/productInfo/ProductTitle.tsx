'use client'

import { FC } from 'react'

import ButtonFavorite from '@/components/buttons/favorite'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { Product, SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import useReviewRating from '@/hooks/useReviewRating'
import { Link } from '@/navigation'
import useProductBaseInfo from '@/queries/product/useProductBaseInfo'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { NoteRemove } from 'iconsax-react'

interface IProps {
    productBrandSlug: Product['brand']['slug']
    brandTitle?: Product['brand']['title']
    name: Product['name']
    productId: Product['id']
    selectedInstance: SuggestedInstanceProps
    suggestedInstance: SuggestedInstanceProps
}

const ProductTitle: FC<IProps> = ({
    brandTitle,
    productBrandSlug,
    name,
    selectedInstance,
    suggestedInstance,
}) => {
    const productInstanceId = suggestedInstance?.id
    const productInstanceSlug = suggestedInstance?.slug
    const dataReview = useReviewRating(selectedInstance?.slug)
    const { productSuggestedPrice } = useProductBaseInfo(productInstanceSlug)
    const price = productSuggestedPrice(productInstanceId)

    return (
        <div className="flex gap-4">
            <div className="flex flex-1 flex-col gap-4">
                <div className="flex flex-1 flex-col gap-2">
                    <Link
                        //@ts-ignore
                        href={`/brand/${productBrandSlug}`}
                        className="text-base font-semibold text-warning-600 underline hover:opacity-90"
                        aria-label={brandTitle}
                    >
                        {brandTitle}
                    </Link>

                    <h1 className="line-clamp-2 font-yakanEnNum text-lg font-semibold text-grayscale-950 md:text-xl">
                        {name}
                    </h1>
                </div>

                <ShowRate
                    rate={dataReview?.result?.avg ?? 0}
                    total={dataReview?.result?.total ?? 0}
                />

                <div className="hidden md:block">
                    <ShowPrice
                        price={price}
                        className="text-2xl font-bold text-grayscale-950"
                    />
                </div>
            </div>

            <aside
                className="hidden flex-col gap-4 lg:flex"
                aria-label="Product actions"
            >
                <ButtonFavorite
                    style={1}
                    place="page"
                    className="h-11 w-11 rounded-full bg-base-white p-0 text-grayscale-700 shadow-sm hover:bg-base-white"
                    slug={productInstanceSlug}
                />

                <ModalShareLinkSocial />

                <CreateTicket
                    refSubject={productInstanceSlug}
                    trigger={
                        <Button
                            className="h-11 w-11 rounded-full bg-base-white p-0 text-grayscale-600 shadow-sm"
                            title="Report This item"
                        >
                            <NoteRemove />
                        </Button>
                    }
                    refId={productInstanceId}
                    refType={TicketTypeEnum.PRODUCT}
                />
            </aside>
        </div>
    )
}

export default ProductTitle
