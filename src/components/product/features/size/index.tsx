'use client'

import { Link } from '@/navigation'
import React, { useContext, useState } from 'react'
import { productCtx } from '../../context'

type Props = {
    fieldId: string
    optionId: string[]
    value: string[]
    field: {
        name: string
        fieldName: string
    }
    guide?: any
}

export default function FeatureSize({ value, field, guide, fieldId }: Props) {
    const { setFeatureID } = useContext(productCtx)
    const [size, setSize] = useState(0)

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{field?.name}:</span>
                <span className="inline-block min-w-10 font-normal">
                    {value ? value[size] : ''}
                </span>

                {guide && (
                    <Link
                        href={guide.url}
                        className="ms-auto underline underline-offset-4 lg:ms-0"
                    >
                        {guide.name}
                    </Link>
                )}
            </div>

            <div className="scroll-0 flex gap-3 overflow-x-auto py-5 lg:mt-5 lg:flex-wrap lg:p-0">
                {value?.map((item, index) => (
                    <button
                        key={`product-size-${index}`}
                        className={`rounded-lg border-2 px-10 py-2 ${size === index ? 'border-white bg-white shadow-sm-light' : 'pointer-events-none border-border-primary text-font-unSelect'}`}
                        onClick={() => {
                            setSize(index)
                            setFeatureID(fieldId)
                        }}
                    >
                        {item}
                    </button>
                ))}
            </div>
        </div>
    )
}
