'use client'
import CardSeller from '@/components/cards/sellers'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import ButtonShowMoreLess from '../../buttons/show-more-less'
import useProductData from '@/queries/product/useProductData'

export default function Sellers() {
    const translateProduct = useTranslations()
    const [previewSellers, setPreviewSellers] = useState(3)

    const { sellers } = useProductData()

    if (!sellers?.length || sellers?.length < 1) return null

    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                {translateProduct('seller-list-title')}
            </p>
            {sellers?.map(
                (item, index) =>
                    index < previewSellers && (
                        <CardSeller key={item.id} {...item} />
                    )
            )}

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
