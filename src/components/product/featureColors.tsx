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

    console.log(data)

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
                        className={`shadow-lg-light rounded-lg border-2 p-4 ${item.status ? 'border-white bg-white' : 'border-border-primary text-font-unSelect bg-bg-1 pointer-events-none opacity-40'}`}
                        onClick={() => setSize(index)}
                    >
                        {item?.image ? (
                            <img
                                src={item.image}
                                alt=""
                                className="shadow-lg-light aspect-square w-12 overflow-hidden rounded-full"
                            />
                        ) : (
                            <div
                                className={`shadow-lg-light aspect-square w-12 overflow-hidden rounded-full`}
                                style={{
                                    backgroundColor: item.color,
                                }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </div>
    )
}
