'use client'
import { useState } from 'react'
import ButtonShowMoreLess from '../../buttons/show-more-less'
import { type Sellers } from './type'
import CardSeller from '@/components/cards/sellers'
import { Seller } from '@/components/cards/sellers/type'
import useProductData from '@/queries/product/useProductData'
import { useTranslations } from 'next-intl'

export default function Sellers() {
    const translateProduct = useTranslations('productPage')
    const { instances } = useProductData()
    const [previewSellers, setPreviewSellers] = useState(3)
    if (instances?.length === 0) return null

    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                {translateProduct('seller-list-title')}
            </p>
            {instances?.map(
                (item, index) =>
                    index < previewSellers && (
                        // @ts-ignore
                        <CardSeller
                            key={`product-card-seller-${index}`}
                            {...item}
                        />
                    )
            )}

            {/* more seller button */}

            {instances?.length > 3 && (
                <ButtonShowMoreLess
                    setter={setPreviewSellers}
                    moreCount={instances?.length}
                    lessCount={3}
                />
            )}
        </>
    )
}
