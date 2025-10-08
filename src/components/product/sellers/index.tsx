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
            <p className="my-5 text-lg font-bold text-black">
                {translateProduct('seller-list-title')}
            </p>
            <div className='flex flex-col justify-start gap-4'>

            {sellers?.map(
                (item, index) =>
                    index < previewSellers && (
                        <CardSeller key={item.id} {...item} />
                    )
                )}
                </div>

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
