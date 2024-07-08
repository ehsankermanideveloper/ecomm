'use client'
import React, { useState } from 'react'
import ContainerModal from '../container__modal'
import { TickCircle } from 'iconsax-react'

export default function ButtonAddToCart() {
    const [addtocart, setAddtocart] = useState(false)

    const handleAddToCart = () => {
        setAddtocart(true)
    }
    return (
        <>
            <button
                type="button"
                className="flex h-12 w-60 items-center justify-center rounded-xl bg-[#3570DB] text-lg font-semibold text-white"
                onClick={handleAddToCart}
            >
                Add to cart
            </button>

            <ContainerModal
                status={addtocart}
                setStatus={setAddtocart}
                title={
                    <p className="flex items-center gap-1.5 text-lg font-medium text-[#3AAD00]">
                        <TickCircle size={24} variant="Bold" /> Added to cart
                    </p>
                }
            >
                <div className="border-b border-[#DDDDDD] px-4 py-2">
                    <div className="flex items-center justify-between text-lg">
                        <span className="text-[#808080]">Subtotal</span>
                        <span>$2.198,00</span>
                    </div>

                    <div className="flex items-center justify-between text-lg">
                        <span className="text-[#808080]">Taxes</span>
                        <span>Calculated at checkout</span>
                    </div>
                </div>

                <div className="flex items-center justify-between px-4 py-2">
                    <span className="text-[#808080]">Estimated total</span>
                    <span>$2.198,00</span>
                </div>

                <div className="grid grid-cols-2 gap-4 px-4 py-2">
                    <button className="flex items-center justify-center rounded-xl border border-[#DDDDDD] py-2 text-base font-semibold">
                        View cart
                    </button>
                    <button className="flex items-center justify-center rounded-xl border border-[#3570DB] bg-[#3570DB] py-2 text-base font-semibold text-white">
                        Checkout (1)
                    </button>
                </div>
            </ContainerModal>
        </>
    )
}
