'use client'
import { useState } from 'react'
import ButtonShowMoreLess from '../../buttons/show-more-less'
import { type Sellers } from './type'
import CardSeller from '@/components/cards/sellers'
import { Seller } from '@/components/cards/sellers/type'
import useProductData from '@/queries/product/useProductData'

export default function Sellers() {
    const { instances } = useProductData()
    const [previewSellers, setPreviewSellers] = useState(3)

    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                Sellers of this product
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
