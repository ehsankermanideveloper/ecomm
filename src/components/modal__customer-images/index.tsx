import React from 'react'

const data = Array.from({ length: 13 })

export default function ModalCustomerImages() {
    return (
        <>
            <div className="border-b border-[#ddd] px-4 py-2">
                <p className="text-2xl font-bold text-[#212121]">
                    Customer images
                </p>
            </div>

            <div className="max-h-[35rem] overflow-y-auto">
                <div className="grid w-full grid-cols-4 gap-3 overflow-y-auto p-4">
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
        </>
    )
}
