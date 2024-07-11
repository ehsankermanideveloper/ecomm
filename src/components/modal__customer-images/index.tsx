'use client'

import React from 'react'

const data = Array.from({ length: 13 })

export default function ModalCustomerImages() {
    return (
        <div className="relative h-dvh overflow-y-auto lg:h-auto">
            <div className="border-[#ddd] px-4 py-4 lg:border-b lg:py-2">
                <p className="text-center text-2xl font-bold text-[#212121] lg:text-start">
                    Customer images
                </p>
            </div>

            <div className="overflow-y-auto lg:max-h-[35rem]">
                <div className="grid w-full grid-cols-3 gap-3 overflow-y-auto p-4 lg:grid-cols-4">
                    {data.map((item, index) => (
                        <div
                            key={`customer-image-item-${index}`}
                            className="relative aspect-square w-full rounded-2xl border border-[#CDCFD2]"
                        >
                            <img
                                src={'/images/product/phone-1.png'}
                                alt=""
                                className="h-full w-full"
                            />
                        </div>
                    ))}
                </div>
            </div>
            <div />
        </div>
    )
}
