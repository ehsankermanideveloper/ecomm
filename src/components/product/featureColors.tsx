'use client'

import { Link } from '@/navigation'
import React, { useState } from 'react'

type Props = {
    title: string

    data: {
        name: string
        image?: string
        color?: string
        status: boolean
    }[]
}

export default function FeatureColors({ title, data }: Props) {
    const [size, setSize] = useState(data.findIndex((v) => v.status == true))

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{title}:</span>
                <span className="inline-block min-w-10 font-normal capitalize">
                    {data[size].name}
                </span>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
                {data.map((item, index) => (
                    <button
                    aria-label={item.name}
                        key={`product-size-${index}`}
                        className={`rounded-lg border-2 p-4 ${item.status ? 'border-white bg-white' : 'pointer-events-none border-[#CDCFD2] bg-[#F5F5F7] text-[#CDCFD2] opacity-40'}`}
                        onClick={() => setSize(index)}
                        style={{
                            boxShadow: item.status
                                ? '0px 4px 40px 0px #0000001A'
                                : 'none',
                        }}
                    >
                        {item?.image ? (
                            <img
                                src={item.image}
                                alt=""
                                className="aspect-square w-12 overflow-hidden rounded-full"
                            />
                        ) : (
                            <div
                                className="aspect-square w-12 overflow-hidden rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </div>
    )
}
