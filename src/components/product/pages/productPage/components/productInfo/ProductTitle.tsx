'use client'

import Link from 'next/link'
import { FC } from 'react'

import ButtonFavorite from '@/components/buttons/favorite'
import ModalShareLinkSocial from '@/components/modals/shareLinkSocial'
import { Product, SuggestedInstanceProps } from '@/components/product/type'
import ShowPrice from '@/components/showPrice'
import ShowRate from '@/components/showRate'
import { CreateTicket } from '@/components/ticketing'
import { Button } from '@/components/ui/button'
import { defaultLocale } from '@/config'
import useReviewRating from '@/hooks/useReviewRating'
import useProductData from '@/queries/product/useProductData'
import { TicketTypeEnum } from '@/queries/ticketing/useTicketingData'
import { NoteRemove } from 'iconsax-react'
import { useLocale } from 'next-intl'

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
}) => {
    const locale = useLocale()
    const dataReview = useReviewRating(selectedInstance?.slug)
    const { productSuggestedPrice } = useProductData()

    const productInstanceSlug = suggestedInstance?.slug
    const productInstanceId = suggestedInstance?.id

    const searchBase =
        locale === defaultLocale ? '/search' : `/${locale}/search`
    const brandHref =
        brandCode != null && String(brandCode).trim() !== ''
            ? `${searchBase}?brands[0]=${encodeURIComponent(String(brandCode))}`
            : undefined

    const brandEl = (
        <span className="text-base font-semibold text-warning-600 underline">
            {brand}
        </span>
    )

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
                        price={productSuggestedPrice}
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
