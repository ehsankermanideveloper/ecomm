'use client'
import React, { useState } from 'react'
import CardSeller from './cardSeller'
import { ArrowDown2, ArrowUp2 } from 'iconsax-react'

const dataSellers = [1, 1, 1, 1]

export default function Sellers() {
    const [previewSellers, setPreviewSellers] = useState(3)
    const [showMore, setShowMore] = useState(true)
    return (
        <>
            <p className="mt-10 text-lg font-bold text-black">
                Sellers of this product
            </p>
            {dataSellers.map(
                (item, index) =>
                    index <= previewSellers - 1 && (
                        <CardSeller key={`product-card-seller-${index}`} />
                    )
            )}

            {/* more seller button */}
            {dataSellers.length > 3 && (
                <button
                    type="button"
                    className="mx-auto mt-8 flex h-14 w-60 items-center justify-center gap-1 rounded-lg bg-white text-lg font-semibold text-[#3E5D66]"
                    style={{ boxShadow: '0px 4px 40px 0px #10182826' }}
                    onClick={() => {
                        if (showMore) setPreviewSellers(dataSellers.length)
                        else setPreviewSellers(3)

                        setShowMore(!showMore)
                    }}
                >
                    {showMore ? (
                        <>
                            Show More
                            <ArrowDown2 size="24" variant="Outline" />
                        </>
                    ) : (
                        <>
                            Show Less
                            <ArrowUp2 size="24" variant="Outline" />
                        </>
                    )}
                </button>
            )}
        </>
    )
}
