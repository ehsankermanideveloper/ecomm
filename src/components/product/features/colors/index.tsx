'use client'

import { useContext, useState } from 'react'
import { productCtx } from '../../context'
import useUrl from '@/hooks/useUrl'
import { useRouter } from 'next/navigation'

type Props = {
    fieldId: string
    optionId: string[]
    value: string[]
    field: {
        name: string
        fieldName: string
    }
}

export default function FeatureColors({ value, field, fieldId }: Props) {
    const url = useUrl()
    const router = useRouter()

    // const { setFeatureID } = useContext(productCtx)
    const [size, setSize] = useState(0)

    return (
        value !== null &&
        field?.name && (
            <div className="mt-6 px-4">
                <div className="flex items-center gap-1 text-lg text-black">
                    <span className="font-bold">{field?.name}:</span>
                    <span className="inline-block min-w-10 font-normal capitalize">
                        {value ? value[size] : ''}
                    </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                    {value?.map((item, index) => (
                        <button
                            aria-label={item}
                            key={`product-size-${index}`}
                            className={`rounded-lg border-2 p-4 ${size === index ? 'border-white bg-white shadow-lg-light' : 'border-[#CDCFD2] bg-[#F5F5F7]'}`}
                            onClick={() => {
                                setSize(index)
                                // setFeatureID(fieldId)

                                const URL = `${url}?attributes[0][f]=${field?.fieldName}&attributes[0][v]=${item.replace('#', '')}`
                                router.push(URL)
                            }}
                        >
                            <div
                                className={`aspect-square w-12 overflow-hidden rounded-full shadow-lg-light`}
                                style={{
                                    backgroundColor: item,
                                }}
                            />
                        </button>
                    ))}
                </div>
            </div>
        )
    )
}
