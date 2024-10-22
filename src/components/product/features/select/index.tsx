'use client'

import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import { useRouter, useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { AttributesProps } from '../../type'

export default function FeatureSelect({
    value,
    field,
    fieldId,
}: AttributesProps) {
    const router = useRouter()
    const url = useUrl()

    const searchParams = useSearchParams()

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
            ? value?.[selectedIndex].name
            : fieldSuggest?.option?.name
    }, [selectedIndex, value])

    const createURL = (selectedItem: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('attributes[0][f]', field?.fieldName)
        params.set('attributes[0][v]', selectedItem)
        return `${url}?${params.toString()}`
    }

    const handleClick = (item: string) => {
        const newURL = createURL(item)

        if (typeof window !== undefined)
            window.history.pushState(null, '', newURL)
    }

    if (!value || value.length === 0 || !field?.name) {
        return null
    }

    return (
        value?.length > 1 && (
            <div className="mt-6 px-4">
                <div className="flex items-center gap-1 text-lg text-black">
                    <span className="font-bold">{field?.name}:</span>
                    <span className="inline-block min-w-10 font-normal">
                        {selectedValue}
                    </span>
                </div>

                <div className="scroll-0 flex gap-3 overflow-x-auto px-1 py-5 lg:mt-5 lg:flex-wrap lg:p-0">
                    {value?.map((item) => {
                        const isSelected = item.value === fieldSuggest.value
                        return (
                            <button
                                aria-label={item.value}
                                key={`product-size-${item.value}`}
                                className={`rounded-lg border-2 px-10 py-2 ${isSelected ? 'border-white bg-white shadow' : 'border-[#CDCFD2] bg-[#F5F5F7]'}`}
                                onClick={() => handleClick(item.value)}
                                aria-pressed={isSelected}
                            >
                                {item?.name}
                            </button>
                        )
                    })}
                </div>
            </div>
        )
    )
}
