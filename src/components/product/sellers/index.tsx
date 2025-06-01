'use client'
import CardSeller from '@/components/cards/sellers'
import { useTranslations } from 'next-intl'
import { useState } from 'react'
import ButtonShowMoreLess from '../../buttons/show-more-less'
import { InstancesProps } from '../type'

export default function Sellers({
    instances,
}: {
    instances?: InstancesProps[]
}) {
    const translateProduct = useTranslations()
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
                        <CardSeller key={item.id} {...item} />
                    )
            )}

            {instances?.length && instances?.length > 3 && (
                <ButtonShowMoreLess
                    setter={setPreviewSellers}
                    moreCount={instances?.length}
                    lessCount={3}
                />
            )}
        </>
    )
}
