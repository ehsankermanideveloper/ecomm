'use client'

import { FC } from 'react'
import Link from 'next/link'
import { useLocale } from 'next-intl'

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
import useProductData from '@/queries/product/useProductData'
import { defaultLocale } from '@/config'
import useProductPrice from '@/queries/product/useProductPrice'

interface IProps {
    brand: Product['brand']['title']
    brandCode?: string | null
    name: Product['name']
    productId: Product['id']
    selectedInstance: SuggestedInstanceProps
    suggestedInstance: SuggestedInstanceProps
}

const ProductTitle: FC<IProps> = ({
    name,
    brand,
    brandCode,
    selectedInstance,
    suggestedInstance,
}) => {
    const productInstanceId = suggestedInstance?.id
    const productInstanceSlug = suggestedInstance?.slug

    const locale = useLocale()
    const dataReview = useReviewRating(selectedInstance?.slug)
    const { productSuggestedPrice } = useProductPrice(productInstanceSlug)
    const price = productSuggestedPrice(productInstanceId)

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
        <section className="flex gap-4">
            <div className="flex flex-1 flex-col gap-4">
                <div className="flex flex-1 flex-col gap-2">
                    {brandHref ? (
                        <Link
                            href={brandHref}
                            className="text-base font-semibold text-warning-600 underline hover:opacity-90"
                            aria-label={brand}
                        >
                            {brand}
                        </Link>
                    ) : (
                        brandEl
                    )}
                    <h1 className="line-clamp-2 text-lg font-semibold text-grayscale-950 md:text-xl">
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

            <div className="hidden flex-col gap-4 lg:flex">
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
            </div>
        </section>
    )
}

export default ProductTitle
