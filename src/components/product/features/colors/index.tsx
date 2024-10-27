'use client'

import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import { GetColorName } from 'hex-color-to-color-name'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { AttributesProps } from '../../type'

type Props = {
    fieldId: string
    optionId: string[]
    value: string[]
    field: {
        name: string
        fieldName: string
    }
}

export default function FeatureColors({
    value,
    field,
    fieldId,
}: AttributesProps) {
    const searchParams = useSearchParams()
    const url = useUrl()

    const { suggestedInstance } = useProductData()

    const fieldSuggest = suggestedInstance?.fieldsValue?.find(
        (v) => v.fieldId === fieldId
    )

    const fieldValue = searchParams.get('attributes[0][v]') || ''

    const selectedIndex = useMemo(() => {
        return value?.findIndex((item) => item.value === fieldValue)
    }, [value, fieldValue])

    const selectedValue = useMemo(() => {
        return selectedIndex !== -1
            ? value?.[selectedIndex]?.name
            : fieldSuggest?.option?.name
    }, [selectedIndex, value])

    const createURL = (selectedItem: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('attributes[0][f]', field.fieldName)
        params.set('attributes[0][v]', selectedItem)
        return `${url}?${params.toString()}`
    }

    const handleClick = (item: string) => {
        const newURL = createURL(item)
        if (typeof window !== undefined)
            window.history.pushState(null, '', newURL)
    }

    if (!value || value?.length === 0 || !field?.name) {
        return null
    }

    return (
        <div className="mt-6 px-4">
            <div className="flex items-center gap-1 text-lg text-black">
                <span className="font-bold">{field?.name}:</span>

                <span className="inline-block min-w-10 font-normal capitalize">
                    {selectedValue}
                </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
                {value?.map((item) => {
                    const isSelected = item?.value === fieldSuggest?.value
                    return (
                        <button
                            aria-label={item?.value}
                            key={`product-color-${item?.value}`}
                            className={`rounded-lg border-2 p-4 transition-colors duration-200 ${
                                isSelected
                                    ? 'border-white bg-white shadow-lg-light'
                                    : 'border-[#CDCFD2] bg-[#F5F5F7]'
                            }`}
                            onClick={() => handleClick(item?.value)}
                            aria-pressed={isSelected}
                        >
                            <div
                                className="aspect-square w-12 overflow-hidden rounded-full shadow-lg-light"
                                style={{
                                    backgroundColor: item.value,
                                }}
                            />
                        </button>
                    )
                })}
            </div>
        </div>
    )
}
