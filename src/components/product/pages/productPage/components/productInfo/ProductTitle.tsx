import { FC } from 'react'
import Link from 'next/link'

import { Product, SuggestedInstanceProps } from '@/components/product/type'
import ShowRate from '@/components/showRate'
import useReviewRating from '@/hooks/useReviewRating'
import ShowPrice from '@/components/showPrice'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import { NoteRemove } from 'iconsax-react'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import ButtonFavorite from '@/components/buttons/favorite'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'

interface IProps {
    brand: Product['brand']['title']
    brandCode?: Product['brand']['code']
    name: Product['name']
    productId: Product['id']
    selectedInstance: SuggestedInstanceProps
    suggestedInstance: SuggestedInstanceProps
}

const ProductTitle: FC<IProps> = ({
    brand,
    brandCode,
    name,
    selectedInstance,
    suggestedInstance,
    productId,
}) => {
    const dataReview = useReviewRating(selectedInstance?.slug)

    const productInstanceSlug = suggestedInstance?.slug
    const productInstanceId = suggestedInstance?.id

    return (
        <div className="flex gap-4">
            <div className="flex flex-1 flex-col gap-4">
                <div className="flex flex-1 flex-col gap-2">
                    <Link
                        href={
                            brandCode
                                ? {
                                      pathname: '/search',
                                      query: {
                                          'brands[0]': String(brandCode),
                                      },
                                  }
                                : '/search'
                        }
                        className="text-base font-semibold text-warning-600 underline"
                    >
                        {brand}
                    </Link>
                    <h1
                        id="product-title"
                        className="line-clamp-2 text-lg font-semibold text-grayscale-950 md:text-xl"
                    >
                        {name}
                    </h1>
                </div>

                <ShowRate
                    rate={dataReview?.result?.avg ?? 0}
                    total={dataReview?.result?.total ?? 0}
                />

                <div className="hidden md:block">
                    <ShowPrice
                        price={selectedInstance?.formattedPrice}
                        className="text-2xl font-bold text-grayscale-950"
                    />
                </div>
            </div>

            <aside className="hidden flex-col gap-4 lg:flex" aria-label="Product actions">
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
