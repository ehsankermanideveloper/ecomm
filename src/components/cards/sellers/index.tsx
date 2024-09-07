'use client'
import { ShieldTick, Shop, TruckFast } from 'iconsax-react'
import React from 'react'
import ButtonAddToCart from '../../buttons/addToCart'
import useLargeScreen from '@/hooks/useLargeScreen'
import SendSeller from '../../icons/sendSeller'
import { InstancesProps } from '@/components/product/type'

export default function CardSeller(props: InstancesProps) {
    const { name, price, store } = props

    const largeScreen = useLargeScreen()

    return (
        <div className="mt-4 flex flex-col gap-5 rounded-2xl bg-white p-6 shadow-sm-light">
            <div className="flex items-center">
                <div className="flex w-80 gap-1">
                    <Shop size="1.5rem" color="#000" variant="Outline" />
                    <div>
                        <p className="text-sm font-semibold">{store.name}</p>
                        <div className="flex items-center gap-2 text-xs">
                            <div className="flex gap-0.5">
                                <span className="text-font-essential">
                                    100%
                                </span>
                                <span className="text-font-dark">
                                    Satisfaction
                                </span>
                            </div>
                            <div className="h-4 border-s border-border-dark" />
                            <div className="flex gap-0.5">
                                <span className="text-font-essential">
                                    Excellent
                                </span>
                                <span className="text-font-dark">
                                    Performance
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                {largeScreen && (
                    <>
                        <div className="ms-auto w-48 text-lg font-bold">
                            ${price}
                        </div>
                        <ButtonAddToCart
                            className="h-10 w-48"
                            productInstanceId=""
                        />
                    </>
                )}
            </div>

            <div className="flex items-center">
                <div className="flex w-80 gap-1">
                    <div>
                        <ShieldTick
                            size="1.5rem"
                            color="#000"
                            variant="Outline"
                        />
                    </div>
                    <div className="text-xs text-black">
                        18-month media processing warranty + 12-month theft,
                        breakage and corrosion insurance
                    </div>
                </div>
                <div className="ms-auto flex w-48 items-center gap-2 text-xs text-font-dark2">
                    <TruckFast size="1.5rem" variant="Outline" />
                    <span>Send E-Comme</span>
                </div>
                <div className="flex w-48 items-center justify-center gap-1 text-xs text-font-dark2">
                    <SendSeller />
                    <span>Send seller</span>
                </div>
            </div>

            {!largeScreen && (
                <div className="flex items-center justify-between border-t pt-5">
                    <div className="w-48 text-lg font-bold">${price}</div>
                    <ButtonAddToCart
                        className="h-10 w-48"
                        productInstanceId=""
                    />
                </div>
            )}
        </div>
    )
}
