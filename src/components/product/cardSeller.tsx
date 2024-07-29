'use client'
import { ShieldTick, Shop, TruckFast } from 'iconsax-react'
import React from 'react'
import ButtonAddToCart from '../button__addToCart'
import useLargeScreen from '@/hooks/useLargeScreen'

export default function CardSeller() {
    const largeScreen = useLargeScreen()

    return (
        <div className="shadow-sm-light mt-4 flex flex-col gap-5 rounded-2xl bg-white p-6">
            <div className="flex items-center">
                <div className="flex w-80 gap-1">
                    <Shop size="24" color="#000" variant="Outline" />
                    <div>
                        <p className="text-sm font-semibold">
                            Fakhr smart business
                        </p>
                        <div className="flex items-center gap-2 text-xs">
                            <div className="flex gap-0.5">
                                <span className="text-font-essential">
                                    100%
                                </span>
                                <span className="text-font-dark">
                                    Satisfaction
                                </span>
                            </div>
                            <div className="border-border-dark h-4 border-s" />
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
                            $36.00
                        </div>
                        <ButtonAddToCart className="h-10 w-48" />
                    </>
                )}
            </div>

            <div className="flex items-center">
                <div className="flex w-80 gap-1">
                    <div>
                        <ShieldTick size="24" color="#000" variant="Outline" />
                    </div>
                    <div className="text-xs text-black">
                        18-month media processing warranty + 12-month theft,
                        breakage and corrosion insurance
                    </div>
                </div>
                <div className="text-font-dark2 ms-auto flex w-48 items-center gap-2 text-xs">
                    <TruckFast size="24" variant="Outline" />
                    <span>Send E-Comme</span>
                </div>
                <div className="text-font-dark2 flex w-48 items-center justify-center gap-1 text-xs">
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M3.99707 20.0033V20.0033C3.99707 17.517 6.01263 15.5015 8.49895 15.5015H11.083"
                            stroke="#323232"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M17.5022 15.0012V18.0025"
                            stroke="#323232"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M21.0039 18.7808C21.0039 18.351 20.6554 18.0025 20.2256 18.0025H14.7793C14.3494 18.0025 14.001 18.351 14.001 18.7808"
                            stroke="#323232"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M15.0014 22.0041H20.0035C20.556 22.0041 21.0039 21.5562 21.0039 21.0037V17.4372C21.0038 17.0318 20.9218 16.6306 20.7628 16.2577L20.4847 15.6085C20.3273 15.2403 19.9657 15.0014 19.5653 15.0012H15.4396C15.0388 15.001 14.6767 15.24 14.5192 15.6085L14.2421 16.2567C14.0831 16.6296 14.001 17.0308 14.001 17.4362V21.0037C14.001 21.5562 14.4489 22.0041 15.0014 22.0041Z"
                            stroke="#323232"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M15.0062 5.24217C16.2223 6.45812 16.5862 8.28693 15.9281 9.87578C15.2701 11.4646 13.7197 12.5006 11.9999 12.5006C10.2802 12.5006 8.72982 11.4646 8.07176 9.87578C7.4137 8.28693 7.77757 6.45812 8.99369 5.24217C9.7909 4.44469 10.8723 3.99664 11.9999 3.99664C13.1276 3.99664 14.209 4.44469 15.0062 5.24217"
                            stroke="#323232"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                    <span>Send seller</span>
                </div>
            </div>

            {!largeScreen && (
                <div className="flex items-center justify-between border-t pt-5">
                    <div className="w-48 text-lg font-bold">$36.00</div>
                    <ButtonAddToCart className="h-10 w-48" />
                </div>
            )}
        </div>
    )
}
