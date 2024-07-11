'use client'
import useLargeScreen from '@/hooks/useLargeScreen'
import { useState } from 'react'
import ButtonShowMoreLess from '../button__show-more-less'
import CardSeller from './cardSeller'

const dataSellers = [1, 1, 1, 1]

export default function Sellers() {
    const [previewSellers, setPreviewSellers] = useState(3)
    const largeScreen = useLargeScreen()

    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                Sellers of this product
            </p>
            {dataSellers.map(
                (item, index) =>
                    index < previewSellers && (
                        <CardSeller key={`product-card-seller-${index}`} />
                    )
            )}

            {/* more seller button */}

            {dataSellers.length > 3 && (
                <ButtonShowMoreLess
                    setter={setPreviewSellers}
                    moreCount={dataSellers.length}
                    lessCount={3}
                />
            )}
        </>
    )
}
