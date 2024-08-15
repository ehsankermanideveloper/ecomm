'use client'
import { useState } from 'react'
import ButtonShowMoreLess from '../../buttons/show-more-less'
import { type Sellers } from './type'
import CardSeller from '@/components/cards/sellers'
import { Seller } from '@/components/cards/sellers/type'

type Props = {
    sellers?: Seller[]
}

export default function Sellers({ sellers }: Props) {
    const [previewSellers, setPreviewSellers] = useState(3)

    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                Sellers of this product
            </p>
            {sellers?.map(
                (item, index) =>
                    index < previewSellers && (
                        <CardSeller
                            key={`product-card-seller-${index}`}
                            {...item}
                        />
                    )
            )}

            {/* more seller button */}

            {sellers?.length > 3 && (
                <ButtonShowMoreLess
                    setter={setPreviewSellers}
                    moreCount={sellers?.length}
                    lessCount={3}
                />
            )}
        </>
    )
}
