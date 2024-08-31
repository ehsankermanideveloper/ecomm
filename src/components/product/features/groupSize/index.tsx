'use client'

import React, { useContext, useState } from 'react'
import { productCtx } from '../../context'
type Props = {
    fieldId: string
    optionId: string[]
    value: {
        name?: string
        currency?: string
        price?: string
    }[]
    field: {
        name: string
        fieldName: string
    }
}

export default function FeatureGroupSize({
    field,
    value,
    fieldId,
    optionId,
}: Props) {
    const { setFeatureID } = useContext(productCtx)

    const [size, setSize] = useState(0)

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{field?.name}:</span>
                <span className="inline-block min-w-10 font-normal">
                    {value ? value[size]?.name : ''}
                </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                {value?.map((item, index) => (
                    <button
                        key={`product-size-${index}`}
                        className={`flex flex-col items-center rounded-lg border-2 px-10 py-2 ${index === size ? 'border-white bg-white shadow-lg-light' : 'pointer-events-none border-border-primary text-font-unSelect'}`}
                        onClick={() => {
                            setSize(index)
                            setFeatureID(fieldId)
                        }}
                    >
                        {item.name}
                        <span>
                            {item.currency}
                            {item.price}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    )
}
