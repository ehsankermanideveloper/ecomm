'use client'

import Link from 'next/link'
import React, { useState } from 'react'

type Props = {
    title: string
    guide?: {
        name: string
        url: string
    }
    data: {
        name: string
        price: string
        currecy: string
        status: boolean
    }[]
}

export default function FeatureSize({ title, data, guide }: Props) {
    const [size, setSize] = useState(data.findIndex((v) => v.status == true))

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{title}:</span>
                <span className="inline-block min-w-10 font-normal">
                    {data[size].name}
                </span>

                {guide && (
                    <Link
                        href={guide.url}
                        className="underline underline-offset-4"
                    >
                        {guide.name}
                    </Link>
                )}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
                {data.map((item, index) => (
                    <button
                        key={`product-size-${index}`}
                        className={`rounded-lg border-2 px-10 py-2 ${item.status ? 'border-white bg-white' : 'pointer-events-none border-[#CDCFD2] text-[#CDCFD2]'}`}
                        onClick={() => setSize(index)}
                        style={{
                            boxShadow: item.status
                                ? '0px 4px 40px 0px #0000001A'
                                : 'none',
                        }}
                    >
                        {item.name}
                    </button>
                ))}
            </div>
        </div>
    )
}
