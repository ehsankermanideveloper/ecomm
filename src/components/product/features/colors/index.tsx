'use client'

import useUrl from '@/hooks/useUrl'
import useProductData from '@/queries/product/useProductData'
import { useRouter, useSearchParams } from 'next/navigation'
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
    const { push } = useRouter()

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
            : fieldSuggest?.options?.[0]?.name
    }, [selectedIndex, value])

    const createURL = (selectedItem: string) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('attributes[0][f]', field.fieldName)
        params.set('attributes[0][v]', selectedItem)
        return `${url}?${params.toString()}`
    }

    const handleClick = (item: string) => {
        const newURL = createURL(item)
        push(newURL, { scroll: false })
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
                    const disabled =
                        suggestedInstance?.fieldsValue.filter(
                            (field) => field.options?.[0].value === item.value
                        ).length !== 0

                    const isSelected =
                        item?.value === fieldSuggest?.options?.[0]?.value
                    return (
                        <button
                            disabled={disabled}
                            style={
                                disabled
                                    ? { opacity: '40%' }
                                    : { opacity: '100%' }
                            }
                            type="button"
                            aria-label={item?.value}
                            key={`product-color-${item?.value}`}
                            className={`rounded-lg border bg-white p-4 transition-colors duration-200 ${
                                isSelected
                                    ? 'border-primary-600'
                                    : 'border-white'
                            }`}
                            onClick={() => handleClick(item?.value)}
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
